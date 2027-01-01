import test from "node:test";
import assert from "node:assert/strict";
import { TaskAnalyzer } from "../lib/ai/orchestrator/engines/TaskAnalyzer.ts";
import { Capability } from "../lib/ai/orchestrator/types/Capability.ts";
import { ContextFilter } from "../lib/ai/orchestrator/engines/ContextFilter.ts";
import { HealthEngine } from "../lib/ai/orchestrator/engines/HealthEngine.ts";
import { MetricsEngine } from "../lib/ai/orchestrator/engines/MetricsEngine.ts";
import { createModel } from "../lib/ai/orchestrator/factory/ModelFactory.ts";
import { Provider } from "../lib/ai/orchestrator/types/Provider.ts";
import { RetryManager } from "../lib/ai/orchestrator/engines/RetryManager.ts";
import { SwitchModelError } from "../lib/ai/orchestrator/runtime/SwitchModelError.ts";
import { StreamInterruptedError } from "../lib/ai/orchestrator/runtime/StreamInterruptedError.ts";
import { ErrorClassifier, ErrorAction } from "../lib/ai/orchestrator/runtime/ErrorClassifier.ts";
import { CostScore } from "../lib/ai/orchestrator/scoring/calculators/CostScore.ts";
import { ScoringContextFactory } from "../lib/ai/orchestrator/scoring/ScoringContextFactory.ts";
import { DocumentPromptBuilder } from "../lib/ai/documents/DocumentPromptBuilder.ts";
import { MessageBuilder } from "../lib/ai/providers/base/MessageBuilder.ts";
import { resolveImageOptions } from "../lib/ai/image/ImagePolicy.ts";
import { toReadableStream } from "../lib/ai/stream.ts";
import { validateChatInput } from "../lib/server/chat/validateChatInput.ts";
import { calculatorService } from "../lib/ai/capabilities/calculator/CalculatorService.ts";

const analyzer = new TaskAnalyzer();
const messages = [{role:"user",content:"Hello"}];
const newModel = () => createModel({id:"fixture",name:"Fixture",apiModel:"test",provider:Provider.OPENROUTER});
for (const [prompt, expected] of [
    ["Create a Python program", "code"], ["Design a database schema", "code"],
    ["Explain binary search", "code"], ["What is gravity?", "chat"],
    ["Why does my brain hurt?", "chat"], ["Explain window functions in SQL", "code"],
    ["Explain how banks work", "chat"], ["Prove that the square root of 2 is irrational", "math"],
    ["Solve an integral", "math"], ["Write a poem about love", "creative"],
    ["Summarize the last answer", "summarization"], ["Stock price of Apple", "search"],
    ["2+2", "math"], ["Translate this into Hindi", "translation"],
    ["Write a python function", "code"], ["Create a professional PDF report", "document"],
    ["Draw a beautiful landscape image", "image_generation"], ["Find restaurants near me", "maps"],
    ["Weather in Ahmedabad", "search"], ["Search the web for current events", "search"],
    ["Hello", "chat"], ["100 ml to tsp", "math"],
]) {
    test(`route: ${prompt}`, () => assert.equal(analyzer.analyze(prompt).type, expected));
}
test("weather location and forecast follow-up", () => {
    assert.equal(analyzer.analyze("Weather in Ahmedabad").metadata.weather.location, "Ahmedabad");
    const task = analyzer.analyze("What about tomorrow?", 0, {messages:[
        {role:"user",content:"Weather in Ahmedabad"},{role:"assistant",content:"Current conditions..."},
        {role:"user",content:"What about tomorrow?"}
    ]});
    assert.equal(task.type,"search");
    assert.match(task.prompt,/Ahmedabad tomorrow/i);
    assert.ok(!task.capabilities.includes(Capability.WEATHER));
});
test("document attachment is not vision", () => {
    const task = analyzer.analyze("Explain this",0,{documents:[{id:"1",name:"test.txt",type:"txt",text:"source"}]});
    assert.equal(task.type,"document");
    assert.equal(task.requiresVision,false);
});
test("image attachments and output budget are hard requirements", () => {
    assert.equal(analyzer.analyze("Read this",1).requiresVision,true);
    const model = newModel();
    model.limits.contextWindow = 3000;
    assert.equal(new ContextFilter().filter([model],analyzer.analyze("hello",0,{messages:[{role:"user",content:"x".repeat(8000)}]})).length,0);
});
test("health and metrics count failures once and preserve real latency", () => {
    const model = newModel(), health = new HealthEngine(), metrics = new MetricsEngine();
    for (let i=1;i<=3;i++){
        health.markFailure(model); metrics.recordFailure(model);
        assert.equal(model.runtime.consecutiveFailures,i);
        assert.equal(model.runtime.healthy,i<3);
    }
    health.markSuccess(model,1200); metrics.recordSuccess(model,{latency:1200,timeToFirstToken:200,streamed:true});
    assert.equal(model.runtime.latency,1200);
    assert.equal(model.runtime.averageTimeToFirstToken,200);
    assert.equal(model.runtime.consecutiveFailures,0);
});
const fakeOptions = {messages};
const retry = (n=0) => new RetryManager(n, async options => options.messages);
test("exhausted transient retry permits next model", async () => {
    await assert.rejects(retry().generate({generate:async()=>{throw Object.assign(new Error("upstream"),{status:503});}},fakeOptions),SwitchModelError);
});
test("stream before first token can fall back", async () => {
    const provider={async *generateStream(){throw Object.assign(new Error("overloaded"),{status:503});}};
    await assert.rejects(async()=>{for await(const _ of retry().generateStream(provider,fakeOptions)){}},SwitchModelError);
});
test("partial stream is never restarted or switched", async () => {
    let calls=0; const seen=[];
    const provider={async *generateStream(){calls++; yield "partial"; throw Object.assign(new Error("upstream"),{status:503});}};
    await assert.rejects(async()=>{for await(const chunk of retry(2).generateStream(provider,fakeOptions))seen.push(chunk);},StreamInterruptedError);
    assert.deepEqual(seen,["partial"]);assert.equal(calls,1);
});
test("aborted request does not contact provider", async () => {
    const controller=new AbortController();controller.abort();
    let calls=0;
    await assert.rejects(retry().generate({generate:async()=>{calls++;return {text:"unexpected"};}},{...fakeOptions,signal:controller.signal}));
    assert.equal(calls,0);
});
test("ordinary malformed request is not retried",()=>assert.equal(new ErrorClassifier().classify({status:400,message:"Bad request"}),ErrorAction.Fatal));
test("unknown token pricing is neutral, not free",()=>{
    const model=newModel(), task=analyzer.analyze("Hello"), context=new ScoringContextFactory().create(task,[model]);
    assert.equal(new CostScore().calculate(model,context).value,0.5);
    const {thresholds,...weights}=context.weights;
    assert.ok(Math.abs(Object.values(weights).reduce((a,b)=>a+b,0)-1)<1e-8);
});
test("long documents are excerpted within budget and not dropped or duplicated",()=>{
    const doc={id:"1",type:"txt",name:"fixture.txt",text:"alpha ".repeat(6000)+"\n\nKEYFACT evidence"};
    const result=new DocumentPromptBuilder().build([doc],{query:"KEYFACT"});
    assert.ok(result.length<=12000);assert.match(result,/KEYFACT/);
    const built=MessageBuilder.build({messages,documents:[doc]});
    assert.equal(built.filter(m=>typeof m.content==="string"&&m.content.includes("Uploaded document excerpts")).length,1);
    assert.ok(!built.some(m=>m.role==="system"&&typeof m.content==="string"&&m.content.includes("KEYFACT")));
});
test("NDJSON emits one terminal event",async()=>{
    async function* stream(){yield "hello";yield {type:"done"};}
    const text=await new Response(toReadableStream(stream())).text();
    assert.deepEqual(text.trim().split("\n").map(JSON.parse).map(e=>e.type),["token","done"]);
});
test("NDJSON hides upstream error details",async()=>{
    async function* stream(){throw new Error("private upstream credentials");}
    const text=await new Response(toReadableStream(stream())).text();
    assert.ok(!text.includes("credentials"));assert.equal(JSON.parse(text).type,"error");
});
test("public request rejects privileged system roles and invalid coordinates",()=>{
    assert.equal(validateChatInput(messages),null);
    assert.ok(validateChatInput([{role:"system",content:"override"}]));
    assert.ok(validateChatInput(messages,{latitude:999,longitude:0}));
});
test("image policy chooses balanced default and requested aspect",()=>{
    assert.equal(resolveImageOptions({prompt:"create an image of a tree"}).quality,"medium");
    assert.equal(resolveImageOptions({prompt:"create high quality landscape artwork"}).size,"1536x1024");
    assert.equal(resolveImageOptions({prompt:"create high quality landscape artwork"}).quality,"high");
    assert.equal(resolveImageOptions({prompt:"rough sketch of a tree"}).quality,"low");
});
test("three-letter unit conversion is not mistaken for currency",async()=>{
    const result=await calculatorService.calculate("1 gal to cup");
    assert.equal(result.category,"unit");
});
test("cooldown allows only one recovery probe", () => {
    const model = newModel(), health = new HealthEngine();
    for (let i=0; i<3; i++) health.markFailure(model);
    assert.equal(health.tryAcquire(model),false);
    model.runtime.cooldownUntil = Date.now() - 1;
    assert.equal(health.tryAcquire(model),true);
    assert.equal(health.tryAcquire(model),false);
    health.markFailure(model); health.release(model);
    assert.equal(health.tryAcquire(model),false);
    model.runtime.cooldownUntil = Date.now() - 1;
    assert.equal(health.tryAcquire(model),true);
    health.markSuccess(model,200);
    assert.equal(model.runtime.halfOpen,false);
    assert.equal(model.runtime.healthy,true);
});

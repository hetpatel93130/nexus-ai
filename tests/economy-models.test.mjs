import test from "node:test";
import assert from "node:assert/strict";
import { economyCatalog } from "../lib/ai/orchestrator/catalog/models/openrouter/index.ts";
import { ContextFilter } from "../lib/ai/orchestrator/engines/ContextFilter.ts";
import { TaskAnalyzer } from "../lib/ai/orchestrator/engines/TaskAnalyzer.ts";
import { defaultImageCatalog, configuredImageCatalog, selectImageProfile } from "../lib/ai/image/ImageCatalog.ts";
import { resolveImageOptions } from "../lib/ai/image/ImagePolicy.ts";
import { OpenRouterImageProvider } from "../lib/ai/providers/image/OpenRouterImageProvider.ts";
import { usageLimits, AdmissionError } from "../lib/server/usage/UsagePolicy.ts";

test("economy default catalog registers all five families with bounded costs",()=>{
    const models=economyCatalog();
    assert.equal(models.length,6);
    assert.deepEqual(new Set(models.map(m=>m.apiModel.split("/")[0])),new Set(["openai","anthropic","google","deepseek","qwen"]));
    assert.ok(models.every(m=>m.runtime.enabled&&m.pricing.inputPerMillion<=0.32&&m.pricing.outputPerMillion<=1.5));
    assert.ok(models.every(m=>m.limits.maxOutputTokens<=8192));
    const task=new TaskAnalyzer().analyze("hello");
    assert.ok(new ContextFilter(.05).filter(models,task).length>=5);
    assert.equal(new ContextFilter(.000001).filter(models,task).length,0);
});
test("HD selects 2K Gemini without offering unverified high GPT pricing",()=>{
    const profiles=defaultImageCatalog();
    assert.equal(profiles.length,2);
    const options=resolveImageOptions({prompt:"create an HD landscape photo"});
    assert.equal(options.quality,"high");
    assert.equal(selectImageProfile(options,profiles,.10).profile.provider,"openrouter-gemini");
    assert.throws(()=>selectImageProfile(options,profiles,.01));
    const poster=resolveImageOptions({prompt:"create a poster with typography"});
    assert.equal(selectImageProfile(poster,profiles,.10).profile.provider,"openrouter-gpt");
});

test("OpenRouter image adapter sends one correctly configured request per model",async()=>{
    const previous=process.env.OPENROUTER_API_KEY;
    process.env.OPENROUTER_API_KEY="mock-test-key";
    try {
        const profiles=defaultImageCatalog();
        for(const profile of profiles) {
            const bodies=[];
            const provider=new OpenRouterImageProvider(profile,async(url,init)=>{
                assert.equal(url,"https://openrouter.ai/api/v1/images");
                bodies.push(JSON.parse(init.body));
                return Response.json({data:[{b64_json:"aW1hZ2U=",media_type:"image/png"}],usage:{cost:.04}});
            });
            const options={prompt:"an abstract painting",quality:profile.provider==="openrouter-gemini"?"high":"medium",size:"1536x1024"};
            const result=await provider.generate(options);
            assert.equal(bodies.length,1);
            assert.equal(bodies[0].n,1);
            assert.equal(bodies[0].model,profile.apiModel);
            assert.equal(result.actualCostUSD,.04);
            if(profile.provider==="openrouter-gemini") {
                assert.equal(bodies[0].resolution,"2K");assert.equal(bodies[0].aspect_ratio,"3:2");assert.ok(!("quality" in bodies[0]));
            } else {
                assert.equal(bodies[0].size,"1536x1024");assert.equal(bodies[0].quality,"medium");assert.ok(!("resolution" in bodies[0]));
            }
        }
        let attempts=0;
        await assert.rejects(()=>new OpenRouterImageProvider(profiles[0],async()=>{attempts++;return new Response("",{status:429})}).generate({prompt:"test"}));
        assert.equal(attempts,1);
    } finally {if(previous===undefined)delete process.env.OPENROUTER_API_KEY;else process.env.OPENROUTER_API_KEY=previous;}
});
test("image admission uses OpenRouter credentials but remains explicitly gated",()=>{
    const keys=["OPENROUTER_API_KEY","OPENAI_API_KEY","NEXUS_IMAGE_CATALOG_JSON","NEXUS_IMAGE_GENERATION_ENABLED"];
    const before=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
    try {
        for(const k of keys)delete process.env[k];
        const account={subject:"account:test",authenticated:true};
        const work={tokenUnits:1,images:1};
        assert.throws(()=>usageLimits(account,work),e=>e instanceof AdmissionError&&e.status===403);
        process.env.NEXUS_IMAGE_GENERATION_ENABLED="true";
        assert.throws(()=>usageLimits(account,work),e=>e.status===503);
        process.env.OPENROUTER_API_KEY="mock-key";
        assert.equal(configuredImageCatalog().length,2);
        assert.ok(usageLimits(account,work).length);
        assert.throws(()=>usageLimits({subject:"guest:test",authenticated:false},work),e=>e.status===401);
    } finally {for(const k of keys){if(before[k]===undefined)delete process.env[k];else process.env[k]=before[k];}}
});

test("OpenRouter chat enforces reviewed rates and low reasoning in provider controls",async()=>{
    const { OpenRouterProvider }=await import("../lib/ai/providers/openrouter.ts");
    const provider=new OpenRouterProvider();
    const controls=provider.requestControls({model:"openai/gpt-6-luna",rateCeiling:{prompt:.1,completion:.5}});
    assert.deepEqual(controls.provider.max_price,{prompt:.1,completion:.5,request:0});
    assert.equal(controls.reasoning.effort,"low");
    assert.equal(provider.requestControls({model:"google/gemini-2.5-flash-lite"}).reasoning,undefined);
});

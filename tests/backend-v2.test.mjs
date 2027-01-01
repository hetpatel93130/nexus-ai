import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { UsageService } from "../lib/server/usage/UsageService.ts";
import { PrismaUsageRepository } from "../lib/server/usage/PrismaUsageRepository.ts";
import { AdmissionError, usageLimits, estimateWork } from "../lib/server/usage/UsagePolicy.ts";
import { resolveGuestIdentity } from "../lib/server/usage/RequestIdentity.ts";
import { readBoundedBody } from "../lib/server/chat/readBoundedBody.ts";
import { PrismaRuntimeRepository } from "../lib/ai/orchestrator/scheduler/RuntimeRepository.ts";
import { ProviderScheduler } from "../lib/ai/orchestrator/scheduler/ProviderScheduler.ts";
import { parseModelManifest } from "../lib/ai/orchestrator/catalog/ValidatedCatalog.ts";
import { parseImageCatalog,selectImageProfile } from "../lib/ai/image/ImageCatalog.ts";
import { resolveImageOptions } from "../lib/ai/image/ImagePolicy.ts";
import { BenchmarkEngine } from "../lib/ai/orchestrator/engines/BenchmarkEngine.ts";
import { QualityScore } from "../lib/ai/orchestrator/scoring/calculators/QualityScore.ts";
import { TaskAnalyzer } from "../lib/ai/orchestrator/engines/TaskAnalyzer.ts";
import { TaskType } from "../lib/ai/orchestrator/types/Task.ts";
import { ModelRegistry } from "../lib/ai/orchestrator/registry/ModelRegistry.ts";
import { createModel } from "../lib/ai/orchestrator/factory/ModelFactory.ts";
import { Provider } from "../lib/ai/orchestrator/types/Provider.ts";
import { ContextFilter } from "../lib/ai/orchestrator/engines/ContextFilter.ts";
import { ScoringContextFactory } from "../lib/ai/orchestrator/scoring/ScoringContextFactory.ts";
import { DecisionEngine } from "../lib/ai/orchestrator/decision/DecisionEngine.ts";
import { RetryManager } from "../lib/ai/orchestrator/engines/RetryManager.ts";
import { HealthEngine } from "../lib/ai/orchestrator/engines/HealthEngine.ts";
import { MetricsEngine } from "../lib/ai/orchestrator/engines/MetricsEngine.ts";
import { AIOrchestrator } from "../lib/ai/orchestrator/AIOrchestrator.ts";
import { SemanticRouter } from "../lib/ai/orchestrator/planning/SemanticRouter.ts";
import { ExecutionPlanner } from "../lib/ai/orchestrator/planning/ExecutionPlanner.ts";
import { StreamInterruptedError } from "../lib/ai/orchestrator/runtime/StreamInterruptedError.ts";
import { validateAttachmentBytes } from "../lib/ai/attachments/AttachmentGuard.ts";

const now=new Date("2027-01-01T00:00:00Z");
const identity={subject:"guest:test",authenticated:false};
const work={tokenUnits:100,images:0};
const env=(name,value,fn)=>{const old=process.env[name];process.env[name]=value;return Promise.resolve().then(fn).finally(()=>{if(old===undefined)delete process.env[name];else process.env[name]=old;});};
const analyzer=new TaskAnalyzer();
const model=(id="fixture",priority=10)=>createModel({
    id,name:id,apiModel:"fixture/"+id,provider:Provider.OPENROUTER,priority,
    features:{streaming:true,json:true},limits:{contextWindow:65536,maxOutputTokens:8192},
});
function prismaAdapter(db) {
    // PGlite is a real PostgreSQL engine in WASM. Only the Prisma transport is
    // adapted here; migration SQL and tagged raw admission/telemetry SQL are identical.
    const query=(handle,strings,values)=>handle.query(strings.map((s,i)=>s+(i<values.length?"$"+(i+1):"")).join(""),values);
    const leaseModel=handle=>({
        count:async({where})=>(await handle.query('SELECT count(*)::int AS n FROM "UsageLease" WHERE "expiresAt">$1'+(where.subject?' AND "subject"=$2':''),[where.expiresAt.gt,...(where.subject?[where.subject]:[])])).rows[0].n,
        create:async({data})=>handle.query('INSERT INTO "UsageLease" ("id","subject","expiresAt") VALUES ($1,$2,$3)',[data.id,data.subject,data.expiresAt]),
        deleteMany:async({where})=>({count:(await handle.query('DELETE FROM "UsageLease" WHERE "id"=$1',[where.id])).affectedRows}),
    });
    return {
        $transaction:callback=>db.transaction(tx=>callback({
            $queryRaw:async(strings,...values)=>(await query(tx,strings,values)).rows,
            usageLease:leaseModel(tx),
        })),
        $executeRaw:async(strings,...values)=>(await query(db,strings,values)).affectedRows,
        $queryRaw:async(strings,...values)=>(await query(db,strings,values)).rows,
        usageLease:leaseModel(db),
        routeRuntime:{
            findUnique:async({where})=>(await db.query('SELECT * FROM "RouteRuntime" WHERE "key"=$1',[where.key])).rows[0]??null,
            findMany:async({where})=>(await db.query('SELECT * FROM "RouteRuntime" WHERE "key"=ANY($1::text[])',[where.key.in])).rows,
            updateMany:async({where,data})=>{
                if(where.cooldownUntil) {
                    const result=await db.query('UPDATE "RouteRuntime" SET "probeId"=$1,"probeUntil"=$2 WHERE "key"=$3 AND "cooldownUntil"<=$4 AND ("probeUntil" IS NULL OR "probeUntil"<=$4)',[data.probeId,data.probeUntil,where.key,where.cooldownUntil.lte]);
                    return {count:result.affectedRows};
                }
                const result=await db.query('UPDATE "RouteRuntime" SET "probeId"=NULL,"probeUntil"=NULL WHERE "key"=$1 AND "probeId"=$2',[where.key,where.probeId]);
                return {count:result.affectedRows};
            },
        },
    };
}
async function withDB(callback) {
    const db=new PGlite();
    try {
        await db.exec(readFileSync(new URL("../prisma/migrations/20270101090000_add_usage_admission/migration.sql",import.meta.url),"utf8"));
        await db.exec(readFileSync(new URL("../prisma/migrations/20270101091000_add_route_runtime/migration.sql",import.meta.url),"utf8"));
        await db.exec(readFileSync(new URL("../prisma/migrations/20270101120000_add_lifetime_entitlements/migration.sql",import.meta.url),"utf8"));
        await db.exec('CREATE TABLE "UserUsage" ("userId" TEXT PRIMARY KEY, "successfulMessages" INTEGER NOT NULL DEFAULT 0)');
        await callback(db,prismaAdapter(db));
    } finally {await db.close();}
}
test("signed guest cookie is stable and tampering changes the identity",()=>{
    const first=resolveGuestIdentity(new Request("https://nexus.example"),"secret");
    const cookie=first.cookie.split(";")[0];
    const same=resolveGuestIdentity(new Request("https://nexus.example",{headers:{cookie}}),"secret");
    assert.equal(same.subject,first.subject);
    assert.equal(same.cookie,undefined);
    const bad=resolveGuestIdentity(new Request("https://nexus.example",{headers:{cookie:cookie.slice(0,-1)+(cookie.endsWith("0")?"1":"0")}}),"secret");
    assert.notEqual(bad.subject,first.subject);
    assert.ok(!first.subject.includes(cookie));
});
test("guest image generation remains gated and all guests share a pool",()=>{
    assert.throws(()=>usageLimits(identity,{...work,images:1},now),error=>error instanceof AdmissionError&&error.status===403);
    assert.ok(usageLimits(identity,work,now).some(limit=>limit.id.includes("guest-pool")));
    assert.ok(estimateWork(1000,1).tokenUnits>estimateWork(1000).tokenUnits);
});
test("actual PostgreSQL admission counters and leases reject overlap and roll back failed reservations",async()=>{
    await withDB(async(db,adapter)=>{
        const service=new UsageService(new PrismaUsageRepository(async()=>adapter));
        const first=await service.admit(identity,work,now);
        await assert.rejects(service.admit(identity,work,now),error=>error.status===429);
        let buckets=(await db.query('SELECT "requests" FROM "UsageBucket"')).rows;
        assert.ok(buckets.every(b=>b.requests===1),"failed transaction must roll back every scope");
        await first.release();
        const second=await service.admit(identity,work,now);
        await second.release();
        await second.release(); // idempotent
        buckets=(await db.query('SELECT "requests" FROM "UsageBucket"')).rows;
        assert.ok(buckets.every(b=>b.requests===2));
        assert.equal((await db.query('SELECT count(*)::int AS n FROM "UsageLease"')).rows[0].n,0);
    });
});
test("global limit applies even when anonymous client identities rotate",async()=>{
    await env("NEXUS_GLOBAL_DAILY_REQUESTS","1",()=>withDB(async(db,adapter)=>{
        const service=new UsageService(new PrismaUsageRepository(async()=>adapter));
        const first=await service.admit(identity,work,now);
        await first.release();
        await assert.rejects(service.admit({...identity,subject:"guest:rotated"},work,now),error=>error.status===429);
        assert.ok((await db.query('SELECT "requests" FROM "UsageBucket"')).rows.every(b=>b.requests===1));
    }));
});
test("shared route SQL persists failure state, one recovery probe, and measured success",async()=>{
    await withDB(async(db,adapter)=>{
        const repo=new PrismaRuntimeRepository(async()=>adapter),key="model:fixture";
        for(let i=0;i<3;i++)await repo.failure(key,{allowed:true},3);
        let state=(await repo.snapshots([key]))[0];
        assert.equal(state.consecutiveFailures,3);
        assert.equal((await repo.acquire(key,new Date())).allowed,false);
        await db.query('UPDATE "RouteRuntime" SET "cooldownUntil"=$1 WHERE "key"=$2',[new Date(Date.now()-1),key]);
        const probe=await repo.acquire(key,new Date());
        assert.ok(probe.allowed&&probe.probeId);
        assert.equal((await repo.acquire(key,new Date())).allowed,false);
        await repo.success(key,probe,930,180);
        state=(await repo.snapshots([key]))[0];
        assert.equal(state.cooldownUntil,null);assert.equal(state.requests,4);
        assert.equal(state.successes,1);assert.equal(state.averageFirstToken,180);
        assert.equal((await repo.acquire(key,new Date())).allowed,true);
    });
});
test("bounded body rejects oversized streamed data",async()=>{
    const body=new ReadableStream({start(c){c.enqueue(new Uint8Array(5));c.enqueue(new Uint8Array(6));c.close();}});
    await assert.rejects(readBoundedBody(new Request("https://nexus.example",{method:"POST",body,duplex:"half"}),10),error=>error.status===413);
    assert.equal((await readBoundedBody(new Request("https://nexus.example",{method:"POST",body:"abc"}),10)).length,3);
});
test("attachment signature checks reject invalid images and Office archives",()=>{
    assert.throws(()=>validateAttachmentBytes({name:"bad.png",type:"image/png"},new Uint8Array([1,2,3])));
    assert.throws(()=>validateAttachmentBytes({name:"bad.docx",type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"},new Uint8Array([1,2,3])));
});
const manifestEntry={id:"verified-test",name:"Test",apiModel:"vendor/test",provider:"openrouter",
    metadataSource:"https://example.invalid/models",verifiedAt:"2026-12-01T00:00:00Z",
    limits:{contextWindow:65536,maxOutputTokens:8192},features:{streaming:true,vision:false,json:true,streamUsage:true},
    capabilities:["chat","coding","tool_use"],scores:{reasoning:80,coding:80,mathematics:80,creativity:80,vision:0,speed:80,reliability:80,instructionFollowing:80},
    pricing:{inputPerMillion:1,outputPerMillion:2},benchmarks:{code:{score:.9,samples:25}}};
test("reviewed model manifest validates limits and prices without false tool claims",()=>{
    const [m]=parseModelManifest(JSON.stringify([manifestEntry]));
    assert.equal(m.pricing.outputPerMillion,2);assert.equal(m.features.tools,false);
    assert.equal(m.benchmarks.code.samples,25);
    assert.ok(!m.capabilities.includes("tool_use"));
    assert.throws(()=>parseModelManifest(JSON.stringify([{...manifestEntry,pricing:{inputPerMillion:-1,outputPerMillion:2}}])));
    assert.throws(()=>parseModelManifest(JSON.stringify([manifestEntry,manifestEntry])));
});
test("benchmark observations inform quality scores",async()=>{
    const m=model(),provider={generate:async()=>({text:"42"})};
    const report=await new BenchmarkEngine().run(m,provider,[{id:"math",task:TaskType.MATH,prompt:"6*7",evaluate:answer=>Number(answer==="42")}]);
    assert.equal(report.byTask.math.score,1);
    const task=analyzer.analyze("Solve an integral");
    const context=new ScoringContextFactory().create(task,[m]);
    const before=new QualityScore().calculate(m,context).value;
    m.benchmarks={math:{score:1,samples:30}};
    assert.ok(new QualityScore().calculate(m,context).value>before);
});
test("image selection keeps size and quality but rejects quotes over cap",()=>{
    const common={provider:"openai",metadataSource:"https://example.invalid/prices",verifiedAt:"2026-12-01",
        scores:{photorealism:95,typography:90,creative:90,general:90}};
    const profiles=parseImageCatalog(JSON.stringify([
        {...common,apiModel:"expensive",prices:{"1536x1024:high":.2}},
        {...common,apiModel:"affordable",prices:{"1536x1024:high":.08}},
    ]));
    const options=resolveImageOptions({prompt:"create high quality landscape photo"});
    assert.equal(selectImageProfile(options,profiles,.1).profile.apiModel,"affordable");
    assert.throws(()=>selectImageProfile(options,profiles,.05));
});
function orchestrator(provider,tools,models=[model("first",20),model("second",10)]) {
    const registry=new ModelRegistry();registry.registerAll(models);
    return new AIOrchestrator(registry,{resolve:()=>provider},analyzer,new ScoringContextFactory(),new DecisionEngine(),
        new RetryManager(0,async options=>options.messages),new HealthEngine(),new MetricsEngine(),new ContextFilter(),tools,
        new ExecutionPlanner(),{refine:async task=>task},new ProviderScheduler(undefined));
}
const opts=content=>({messages:[{role:"user",content}]});
const collect=async engine=>{const events=[];for await(const event of engine)events.push(event);return events;};
test("compound search and calculator evidence reaches selected model with sources",async()=>{
    const calls=[];
    const tools={direct:async()=>null,execute:async(step)=>{
        calls.push(step.kind);
        return step.kind==="search"?{text:"retrieved fact",metadata:{provider:"search",model:"search",apiModel:"search",sources:[{title:"Source",url:"https://example.invalid",content:"evidence"}]}}
            :{text:"",metadata:{calculator:{expression:"2+2",result:"4"}}};
    }};
    const provider={generate:async options=>{assert.match(options.toolEvidence,/retrieved fact/);assert.match(options.toolEvidence,/2\+2 = 4/);return {text:"Verified answer [1]"};}};
    const result=await orchestrator(provider,tools).generate(opts("Current stock price of Apple and calculate 2+2"));
    assert.deepEqual(calls.sort(),["calculate","search"]);
    assert.equal(result.metadata.sources.length,1);
    assert.match(result.text,/Verified answer/);
});
test("invalid JSON stays private and falls back to a second model",async()=>{
    let attempts=0;
    const provider={async *generateStream(){attempts++;yield attempts===1?"not JSON":'{"ok":true}';}};
    const events=await collect(orchestrator(provider,{direct:async()=>null,execute:async()=>{throw Error("unexpected tool");}}).generateStream(opts("Respond in JSON")));
    assert.equal(attempts,2);assert.deepEqual(events.filter(x=>typeof x==="string"),['{"ok":true}']);
    assert.equal(events.filter(x=>x.type==="routing").at(-1).data.fallback,true);
});
test("model failure after visible output never splices another answer",async()=>{
    let calls=0,seen=[];
    const provider={async *generateStream(){calls++;yield "partial";throw Object.assign(Error("network"),{status:503});}};
    await assert.rejects(async()=>{for await(const event of orchestrator(provider,{direct:async()=>null,execute:async()=>{}}).generateStream(opts("Explain gravity")))if(typeof event==="string")seen.push(event);},StreamInterruptedError);
    assert.equal(calls,1);assert.deepEqual(seen,["partial"]);
});
test("semantic assistance cannot enable image generation or tool execution",async()=>{
    const m=model(),registry=new ModelRegistry();registry.register(m);
    await env("NEXUS_SEMANTIC_ROUTER_MODEL",m.id,async()=>{
        const router=new SemanticRouter(registry,{resolve:()=>({generate:async()=>({text:'{"type":"image_generation","confidence":1}'})})});
        const task=analyzer.analyze("Help me with this ambiguous problem");
        assert.equal((await router.refine(task,opts(task.prompt))).type,task.type);
    });
});
import { NativeToolPlanner } from "../lib/ai/orchestrator/planning/NativeToolPlanner.ts";
import { VerificationEngine } from "../lib/ai/orchestrator/engines/VerificationEngine.ts";
import { ContextBudgetEngine } from "../lib/ai/orchestrator/engines/ContextBudgetEngine.ts";
test("native tool planning allows only validated, bounded arithmetic",async()=>{
    const m=model(),registry=new ModelRegistry();m.features.functionCalling=true;registry.register(m);
    await env("NEXUS_NATIVE_TOOL_PLANNER_MODEL",m.id,async()=>{
        const planner=new NativeToolPlanner(registry,{resolve:()=>({planTools:async()=>[
            {name:"search_web",arguments:"{}"},{name:"calculate_expression",arguments:'{"expression":"2*7"}'},
        ]})});
        const task=analyzer.analyze("Calculate this complex problem step by step");
        const steps=await planner.refine(task,opts(task.prompt),[]);
        assert.deepEqual(steps,[{kind:"calculate",expression:"2*7"}]);
    });
});
test("citation verification flags absent and invalid citation indices",()=>{
    const engine=new VerificationEngine();
    assert.equal(engine.inspect("Answer [1]",1).status,"checked");
    assert.equal(engine.inspect("Answer",1).status,"needs_review");
    assert.deepEqual(engine.inspect("Answer [42]",2).invalidCitations,[42]);
});
test("context compaction keeps system and latest request, not detached history",()=>{
    const messages=[{role:"system",content:"system"},{role:"user",content:"x".repeat(4000)},
        {role:"assistant",content:"y".repeat(4000)},{role:"user",content:"latest"}];
    const task=analyzer.analyze("latest",0,{messages,maxTokens:1000});
    const compact=new ContextBudgetEngine().compact(messages,task,2500);
    assert.equal(compact.omitted,2);
    assert.deepEqual(compact.messages.map(m=>m.content),["system","latest"]);
});
import { MemoryExtractor } from "../lib/ai/memory/MemoryExtractor.ts";
import { MemoryEngine } from "../lib/ai/memory/MemoryEngine.ts";
test("memory only persists explicit safe requests, and deletion is account scoped",async()=>{
    const extractor=new MemoryExtractor();
    assert.equal(extractor.extract("I like pizza").operation,"ignore");
    assert.equal(extractor.extract("Remember that my password: secret123").operation,"ignore");
    const events=[];
    const engine=new MemoryEngine({create:async doc=>events.push(doc),delete:async(key,id)=>events.push({key,id}),update:async()=>{}});
    await engine.process("user-one","Remember my name is Het");
    await engine.process("user-one","forget name");
    assert.equal(events[0].key,"name");assert.equal(events[0].userId,"user-one");
    assert.deepEqual(events[1],{key:"name",id:"user-one"});
});
test("complex weather plus live research does not discard current weather",()=>{
    const prompt="Weather in Ahmedabad and search the web for latest news about this event";
    const task=analyzer.analyze(prompt);
    // Compound requests may have a more verbose location; verify plan using extracted metadata.
    const planned=new ExecutionPlanner().plan({...task,type:TaskType.SEARCH,metadata:{weather:{location:"Ahmedabad"}},needsLiveSearch:true},opts(prompt));
    assert.ok(!planned.direct);
    assert.ok(planned.steps.some(step=>step.kind==="weather"));
    assert.ok(planned.steps.some(step=>step.kind==="search"));
});

test("lifetime allowance merges guest and Google account across sessions, IPs, and dates",async()=>{
    const {EntitlementRepository}=await import("../lib/server/usage/EntitlementRepository.ts");
    await withDB(async(db,adapter)=>{
        const repo=new EntitlementRepository(async()=>adapter);
        const service=new UsageService(new PrismaUsageRepository(async()=>adapter,repo));
        const guest={subject:"guest:a",device:"guest:a",signal:"signal:shared",network:"net:home",authenticated:false};
        const account={...guest,subject:"account:a",authenticated:true,userId:"user-a"};
        const spend=async(who,when=now)=>{const a=await service.admit(who,work,when);await a.release();};
        for(let i=0;i<10;i++)await spend(guest,new Date(now.getTime()+Math.floor(i/4)*60000));
        assert.equal((await repo.status(account,now)).messagesLeft,20);
        const tomorrow=new Date(now.getTime()+86400000);
        const rotated={...guest,subject:"guest:rotated",device:"guest:rotated"};
        assert.equal((await repo.status(rotated,tomorrow)).messagesLeft,20);
        const otherNetwork={...account,device:"guest:new-network",signal:"signal:away",network:"net:away"};
        for(let i=0;i<20;i++)await spend(otherNetwork,new Date(tomorrow.getTime()+Math.floor(i/4)*60000));
        assert.equal((await repo.status(guest,tomorrow)).messagesLeft,0);
        await assert.rejects(spend(rotated,tomorrow),e=>e.status===402);
        await assert.rejects(spend(otherNetwork,tomorrow),e=>e.status===402);
        const differentUA={...guest,subject:"guest:other",device:"guest:other",signal:"signal:other"};
        // Counts propagate to every linked network, even after use on a different IP.
        assert.equal((await repo.status(differentUA,tomorrow)).messagesLeft,0);
        await assert.rejects(spend(differentUA,tomorrow),e=>e.status===402);
    });
});
test("separate images and messages, lifetime IP pool defeats cookie and UA rotation",async()=>{
    const {EntitlementRepository}=await import("../lib/server/usage/EntitlementRepository.ts");
    await env("NEXUS_IMAGE_GENERATION_ENABLED","true",()=>env("OPENROUTER_API_KEY","mock-only",()=>withDB(async(db,adapter)=>{
        const repo=new EntitlementRepository(async()=>adapter);
        const service=new UsageService(new PrismaUsageRepository(async()=>adapter,repo));
        const guest={subject:"guest:original",device:"guest:original",network:"net:one",signal:"signal:one",authenticated:false};
        const reserve=async(who,w,when)=>{const a=await service.admit(who,w,when);await a.release();};
        for(let i=0;i<3;i++) await reserve(guest,{...work,images:1},now);
        assert.equal((await repo.status(guest,now)).messagesLeft,30);
        const tomorrow=new Date(now.getTime()+86400000);
        const rotated={...guest,subject:"guest:fresh",device:"guest:fresh",signal:"signal:new"};
        assert.equal((await repo.status(rotated,tomorrow)).imagesLeft,0);
        await assert.rejects(reserve(rotated,{...work,images:1},tomorrow),e=>e.status===402);
        for(let i=0;i<30;i++)await reserve(guest,work,new Date(tomorrow.getTime()+Math.floor(i/4)*60000));
        const later=new Date(tomorrow.getTime()+86400000);
        assert.equal((await repo.status(rotated,later)).messagesLeft,0);
        await assert.rejects(reserve(rotated,work,later),e=>e.status===402);
        const rows=(await db.query(`SELECT sum(g."messages")::int AS "messages",sum(g."images")::int AS "images" FROM "TrialNetworkGrant" n JOIN "TrialGrant" g ON n."grantId"=g."id" WHERE n."networkKey"='net:one'`)).rows;
        assert.deepEqual(rows,[{messages:30,images:3}]);
    })));
});
test("simultaneous final free requests cannot overspend; legacy successful history imports once",async()=>{
    const {EntitlementRepository}=await import("../lib/server/usage/EntitlementRepository.ts");
    await withDB(async(db,adapter)=>{
        const repo=new EntitlementRepository(async()=>adapter);
        const service=new UsageService(new PrismaUsageRepository(async()=>adapter,repo));
        const guest={subject:"account:legacy",authenticated:true,userId:"legacy-user",device:"guest:x",network:"net:x"};
        await db.query('INSERT INTO "UserUsage" ("userId","successfulMessages") VALUES ($1,29)',["legacy-user"]);
        assert.equal((await repo.status(guest,now)).messagesLeft,1);
        assert.equal((await repo.status(guest,now)).messagesLeft,1);
        const results=await Promise.allSettled([service.admit(guest,work,now),service.admit(guest,work,now)]);
        assert.equal(results.filter(r=>r.status==="fulfilled").length,1);
        assert.equal(results.filter(r=>r.status==="rejected"&&r.reason.status===402).length,1);
        assert.equal((await repo.status(guest,now)).messagesLeft,0);
    });
});
test("Razorpay verified payment unlocks Pro once; duplicate, refund and invalid events do not refill",async()=>{
    const {RazorpayBilling,verifyWebhook,assertMonthlyPlan}=await import("../lib/server/billing/RazorpayBilling.ts");
    const {EntitlementRepository}=await import("../lib/server/usage/EntitlementRepository.ts");
    const {createHmac}=await import("node:crypto");
    await withDB(async(db,adapter)=>{
        const billing=new RazorpayBilling(async()=>adapter);
        const ent=new EntitlementRepository(async()=>adapter);
        const service=new UsageService(new PrismaUsageRepository(async()=>adapter,ent));
        const account={subject:"account:a",authenticated:true,userId:"user-paid",network:"net:a"};
        await db.query('INSERT INTO "ProSubscription" ("userId","providerId") VALUES ($1,$2)',[account.userId,"sub_123456"]);
        const raw=Buffer.from('{"example":true}'),signature=createHmac("sha256","test-secret").update(raw).digest("hex");
        assert.ok(verifyWebhook(raw,signature,"test-secret"));
        assert.ok(!verifyWebhook(Buffer.from("{}"),signature,"test-secret"));
        const plan={id:"plan_abcdef",period:"monthly",interval:1,item:{amount:30000,currency:"INR"}};
        assertMonthlyPlan(plan,plan.id);
        assert.throws(()=>assertMonthlyPlan({...plan,item:{amount:100,currency:"INR"}},plan.id));
        const current=new Date();
        const start=new Date(current.getTime()-60000),end=new Date(current.getTime()+29*86400000);
        const sub={id:"sub_123456",plan_id:plan.id,quantity:1,current_start:Math.floor(start.getTime()/1000),current_end:Math.floor(end.getTime()/1000)};
        const payment={id:"pay_123456",amount:30000,currency:"INR",status:"captured"};
        const event={event:"subscription.charged",payload:{subscription:{entity:sub},payment:{entity:payment}}};
        assert.equal((await ent.status(account,current)).plan,"free");
        await assert.rejects(billing.processEvent({...event,payload:{...event.payload,payment:{entity:{...payment,amount:100}}}},plan.id),e=>e.status===400);
        await billing.processEvent(event,plan.id);
        assert.equal((await ent.status(account,current)).messagesLeft,500);
        const lease=await service.admit(account,work,current);await lease.release();
        await billing.processEvent(event,plan.id);
        assert.equal((await ent.status(account,current)).messagesLeft,499);
        await billing.processEvent({event:"refund.processed",payload:{refund:{entity:{payment_id:payment.id,status:"processed",amount:30000}}}},plan.id);
        await billing.processEvent(event,plan.id);
        assert.equal((await ent.status(account,new Date(Date.now()+1000))).plan,"free");
    });
});

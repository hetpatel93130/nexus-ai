import { TaskAnalyzer } from "./engines/TaskAnalyzer";
import { RetryManager } from "./engines/RetryManager";
import { DecisionEngine } from "./decision/DecisionEngine";
import { ModelRegistry } from "./registry/ModelRegistry";
import { ProviderResolver } from "./runtime/ProviderResolver";
import { SwitchModelError } from "./runtime/SwitchModelError";
import { OutputLimitError, StreamInterruptedError } from "./runtime/StreamInterruptedError";
import { InvalidStructuredOutputError, validateJsonOutput } from "./runtime/InvalidStructuredOutputError";
import { ScoringContextFactory } from "./scoring/ScoringContextFactory";
import { HealthEngine } from "./engines/HealthEngine";
import { MetricsEngine } from "./engines/MetricsEngine";
import { ContextFilter } from "./engines/ContextFilter";
import { ExecutionPlanner, makeEvidence, type ToolEvidence, type ToolStep } from "./planning/ExecutionPlanner";
import { NativeToolPlanner } from "./planning/NativeToolPlanner";
import { ContextBudgetEngine } from "./engines/ContextBudgetEngine";
import { VerificationEngine } from "./engines/VerificationEngine";
import { SemanticRouter } from "./planning/SemanticRouter";
import { ProviderScheduler, type ScheduledAttempt } from "./scheduler/ProviderScheduler";
import { capabilityExecutor } from "../capabilities/CapabilityExecutor";
import { searchExecutor } from "../capabilities/executors/SearchExecutor";
import { weatherExecutor } from "../capabilities/executors/WeatherExecutor";
import { mapsExecutor } from "../capabilities/executors/MapsExecutor";
import { calculatorExecutor } from "../capabilities/executors/CalculatorExecutor";
import { executeMemoryCommand } from "../memory/MemoryCommands";
import { contextComposer } from "../context/ContextComposer";
import type { StreamEvent } from "../stream";
import type { AIResponse, GenerateOptions, TokenUsage } from "../types";
import type { Task } from "./types/Task";
import type { ModelNode } from "./types/ModelNode";
import type { ScoreResult } from "./scoring/ScoreResult";

type Prepared = { direct:AIResponse } | {
    options:GenerateOptions; task:Task; ranked:ScoreResult[]; evidence:ToolEvidence; contextPrepared:boolean; omitted:number;
};

interface ToolRunner {
    direct(options:GenerateOptions, task:Task):Promise<AIResponse|null>;
    execute(step:ToolStep,signal?:AbortSignal):Promise<AIResponse>;
}
const defaultTools:ToolRunner={
    direct:(options,task)=>capabilityExecutor.execute(options,task),
    execute:(step,signal)=>{
        switch(step.kind) {
            case "search": return searchExecutor.execute(step.query,signal);
            case "calculate": return calculatorExecutor.execute(step.expression,signal);
            case "weather": return weatherExecutor.execute({location:step.location},signal);
            case "maps": return mapsExecutor.execute(step.query,step.location,signal);
        }
    },
};

export class AIOrchestrator {
    constructor(
        private readonly models:ModelRegistry,
        private readonly providers:ProviderResolver,
        private readonly analyzer:TaskAnalyzer,
        private readonly contextFactory:ScoringContextFactory,
        private readonly decisionEngine:DecisionEngine,
        private readonly retry:RetryManager,
        private readonly health:HealthEngine,
        private readonly metrics:MetricsEngine,
        private readonly contextFilter:ContextFilter,
        private readonly tools:ToolRunner=defaultTools,
        private readonly planner=new ExecutionPlanner(),
        private readonly semantic=new SemanticRouter(models,providers),
        private readonly scheduler=new ProviderScheduler(),
        private readonly nativePlanner=new NativeToolPlanner(models,providers),
        private readonly verification=new VerificationEngine(),
    ) {}

    private async *prepare(options:GenerateOptions, streaming:boolean):AsyncGenerator<StreamEvent,Prepared> {
        const deadline=AbortSignal.timeout(120000);
        options={...options,signal:options.signal?AbortSignal.any([options.signal,deadline]):deadline};
        options.signal!.throwIfAborted();
        const prompt=options.messages.findLast(message=>message.role==="user")?.content??"";
        const memoryResult=await executeMemoryCommand(prompt,options.userId);
        if(memoryResult)return {direct:memoryResult};
        const analyzed=this.analyzer.analyze(prompt,options.images?.length??0,{...options,streaming});
        const task=await this.semantic.refine(analyzed,options);
        const plan=this.planner.plan(task,options);
        if(plan.direct) {
            if(streaming) yield {type:"status",data:task.type==="math"?"Calculating":task.type==="maps"?"Finding places":task.type==="image_generation"?"Creating your image":"Checking the weather"};
            const response=await this.tools.direct(options,task);
            if(response) return {direct:response};
        }
        const steps=await this.nativePlanner.refine(task,options,plan.steps);
        if(streaming && steps.length) {
            const activity={search:"Searching the web",calculate:"Calculating",weather:"Checking the weather",maps:"Finding places"};
            yield {type:"status",data:activity[steps.find(step=>step.kind==="search")?.kind ?? steps[0].kind]};
        }
        const toolResults=await Promise.all(steps.map(async step=>{
            try {
                options.signal!.throwIfAborted();
                return {kind:step.kind,response:await this.tools.execute(step,
                    AbortSignal.any([options.signal!,AbortSignal.timeout(30000)]))};
            } catch {
                options.signal!.throwIfAborted();
                return {kind:step.kind,failed:true};
            }
        }));
        const evidence=makeEvidence(toolResults);
        const composed=await contextComposer.compose(options);
        const added=Math.max(0,composed.reduce((n,m)=>n+m.content.length,0)-options.messages.reduce((n,m)=>n+m.content.length,0));
        options={...options,messages:composed,contextPrepared:true,toolEvidence:evidence.text||undefined};
        let modelTask:Task={...plan.task,estimatedTokens:plan.task.estimatedTokens+Math.ceil((evidence.text.length+added)/2)};
        await this.scheduler.refresh(this.models.getAll());
        this.health.refreshAll(this.models.getAll());
        const forced=process.env.FORCE_PROVIDER;
        const available=this.models.getAvailable().filter(model=>(!forced||model.provider===forced)&&this.scheduler.available(model));
        let candidates=this.contextFilter.filter(available,modelTask);
        let omitted=0;
        if(!candidates.length&&available.length) {
            // Compaction is a last resort; prefer a full-context eligible model first.
            const compact=new ContextBudgetEngine().compact(options.messages,modelTask,Math.max(...available.map(model=>model.limits.contextWindow)));
            if(compact&&compact.omitted>0) {
                const smaller={...modelTask,estimatedTokens:compact.estimatedTokens};
                const eligible=this.contextFilter.filter(available,smaller);
                if(eligible.length) {
                    options={...options,messages:compact.messages};
                    modelTask=smaller;candidates=eligible;omitted=compact.omitted;
                }
            }
        }
        const ranked=candidates.length?this.decisionEngine.decide(candidates,this.contextFactory.create(modelTask,candidates)).ranked.slice(0,3):[];
        return {options,task:modelTask,ranked,evidence,contextPrepared:true,omitted};
    }

    async generate(options:GenerateOptions):Promise<AIResponse> {
        const preparation=await this.prepare(options,false).next();
        if(!preparation.done) throw new Error("Unexpected stream event");
        const prepared=preparation.value;
        if("direct" in prepared) return prepared.direct;
        let last:unknown;
        for(const ranked of prepared.ranked) {
            const model=this.models.get(ranked.modelId);
            if(!model||!this.health.tryAcquire(model)) continue;
            const attempt=await this.scheduler.acquire(model);
            if(!attempt){this.health.release(model);continue;}
            const start=performance.now();
            const usage:TokenUsage={promptTokens:0,completionTokens:0,totalTokens:0};
            try {
                prepared.options.signal?.throwIfAborted();
                const response=await this.retry.generate(this.providers.resolve(model),this.modelOptions(prepared,model,usage));
                if(prepared.task.requiresJson) response.text=validateJsonOutput(response.text);
                const latency=performance.now()-start;
                await this.recordSuccess(model,attempt,latency);
                response.metadata={...response.metadata,...this.metadata(prepared,model,ranked,latency),...this.usageMetadata(model,usage),
                    verification:this.verification.inspect(response.text,prepared.evidence.sources.length,prepared.task.requiresJson)};
                return response;
            } catch(error) {
                prepared.options.signal?.throwIfAborted();
                last=error;
                await this.recordFailure(model,attempt,error);
                if(!(error instanceof SwitchModelError)) throw error;
            } finally {this.health.release(model);await this.scheduler.release(model,attempt);}
        }
        const fallback=this.searchFallback(prepared);
        if(fallback) return fallback;
        throw last??new Error("No eligible AI model available.");
    }

    async *generateStream(options:GenerateOptions):AsyncGenerator<string|StreamEvent> {
        yield {type:"status",data:"Analyzing request"};
        const prepared=yield* this.prepare(options,true);
        if("direct" in prepared) {yield* this.directEvents(prepared.direct);return;}
        if(prepared.omitted)yield {type:"status",data:"Older messages omitted to fit the available model context."};
        let last:unknown;
        for(const ranked of prepared.ranked) {
            const model=this.models.get(ranked.modelId);
            if(!model||!this.health.tryAcquire(model)) continue;
            const attempt=await this.scheduler.acquire(model);
            if(!attempt){this.health.release(model);continue;}
            const start=performance.now();
            const usage:TokenUsage={promptTokens:0,completionTokens:0,totalTokens:0};
            let published=false;
            try {
                prepared.options.signal?.throwIfAborted();
                const routing=this.metadata(prepared,model,ranked);
                yield {type:"routing",data:routing};
                let first:number|undefined, buffered="", inspectionText="";
                for await(const chunk of this.retry.generateStream(this.providers.resolve(model),this.modelOptions(prepared,model,usage))) {
                    first??=performance.now()-start;
                    if(inspectionText.length<100000) inspectionText+=chunk.slice(0,100000-inspectionText.length);
                    if(prepared.task.requiresJson) {
                        buffered+=chunk;
                        if(buffered.length>100000) throw new InvalidStructuredOutputError();
                    } else {published=true;yield chunk;}
                }
                if(prepared.task.requiresJson) {
                    const validated=validateJsonOutput(buffered);
                    published=true;yield validated;
                }
                const latency=performance.now()-start;
                await this.recordSuccess(model,attempt,latency,first);
                yield {type:"routing",data:{...routing,latency,timeToFirstToken:first,...this.usageMetadata(model,usage),
                    verification:this.verification.inspect(inspectionText,prepared.evidence.sources.length,prepared.task.requiresJson)}};
                return;
            } catch(error) {
                prepared.options.signal?.throwIfAborted();
                last=error;
                await this.recordFailure(model,attempt,error);
                if(published || (!(error instanceof SwitchModelError)&&!(error instanceof StreamInterruptedError))) throw error;
            } finally {this.health.release(model);await this.scheduler.release(model,attempt);}
        }
        const fallback=this.searchFallback(prepared);
        if(fallback) {yield* this.directEvents(fallback);return;}
        throw last??new Error("No eligible AI model available.");
    }

    private modelOptions(prepared:Exclude<Prepared,{direct:AIResponse}>, model:ModelNode,usage:TokenUsage):GenerateOptions {
        return {...prepared.options,model:model.apiModel,
            requestStreamUsage:model.features.streamUsage===true,
            rateCeiling:model.pricing.inputPerMillion!==null&&model.pricing.outputPerMillion!==null
                ? {prompt:model.pricing.inputPerMillion,completion:model.pricing.outputPerMillion}:undefined,
            reportUsage:reported=>{
                if([reported.promptTokens,reported.completionTokens,reported.totalTokens].every(v=>Number.isFinite(v)&&v>=0)) {
                    usage.promptTokens+=reported.promptTokens;usage.completionTokens+=reported.completionTokens;usage.totalTokens+=reported.totalTokens;
                }
            },
            maxTokens:Math.min(prepared.options.maxTokens??prepared.task.estimatedOutputTokens??2048,model.limits.maxOutputTokens)};
    }

    private usageMetadata(model:ModelNode,usage:TokenUsage) {
        if(!usage.totalTokens)return {};
        const {inputPerMillion,outputPerMillion}=model.pricing;
        return {usage,estimatedTokenCostUSD:inputPerMillion!==null&&outputPerMillion!==null
            ? (usage.promptTokens*inputPerMillion+usage.completionTokens*outputPerMillion)/1_000_000 : undefined};
    }

    private metadata(prepared:Exclude<Prepared,{direct:AIResponse}>, model:ModelNode, ranked:ScoreResult, latency?:number) {
        return {...prepared.evidence.toolMetadata,task:prepared.task.type,provider:model.provider,model:model.name,apiModel:model.apiModel,score:ranked.total,latency,
            fallback:ranked!==prepared.ranked[0],omittedContextMessages:prepared.omitted||undefined,sources:prepared.evidence.sources.length?prepared.evidence.sources:undefined,
            reasoning:model.scores.reasoning,coding:model.scores.coding,mathematics:model.scores.mathematics,
            creativity:model.scores.creativity,vision:model.scores.vision,speed:model.scores.speed,reliability:model.scores.reliability,
            instructionFollowing:model.scores.instructionFollowing,contextWindow:model.limits.contextWindow,maxOutputTokens:model.limits.maxOutputTokens};
    }

    private async recordSuccess(model:ModelNode,attempt:ScheduledAttempt,latency:number,first?:number) {
        this.health.markSuccess(model,latency);
        this.metrics.recordSuccess(model,{latency,timeToFirstToken:first,streamed:first!==undefined});
        await this.scheduler.success(model,attempt,latency,first);
    }

    private async recordFailure(model:ModelNode,attempt:ScheduledAttempt,error:unknown) {
        if(error instanceof InvalidStructuredOutputError || error instanceof OutputLimitError) {
            model.runtime.qualityFailures=(model.runtime.qualityFailures??0)+1;
        } else if(error instanceof SwitchModelError||error instanceof StreamInterruptedError) {
            this.health.markFailure(model);this.metrics.recordFailure(model);
            await this.scheduler.failure(model,attempt,"model");
        } else if(error && typeof error==="object" && "status" in error && [401,402].includes(Number(error.status))) {
            // Credential/billing faults are gateway-scoped, not evidence all models failed.
            await this.scheduler.failure(model,attempt,"provider");
        }
    }

    private searchFallback(prepared:Exclude<Prepared,{direct:AIResponse}>):AIResponse|undefined {
        if(prepared.task.requiresJson||prepared.options.images?.length||prepared.options.documents?.length||!prepared.evidence.fallback) return;
        const result=prepared.evidence.fallback;
        return {text:"I could retrieve search evidence, but the answer synthesis was unavailable. Here are the retrieved results:\n\n"+result.text.slice(0,6000),
            metadata:{provider:"tavily",model:"Search fallback",apiModel:"tavily-search",fallback:true,sources:prepared.evidence.sources}};
    }

    private async *directEvents(response:AIResponse):AsyncGenerator<StreamEvent> {
        yield {type:"routing",data:response.metadata};
        if(response.imageUrl||response.imageBase64) yield {type:"image",data:{imageUrl:response.imageUrl,imageBase64:response.imageBase64,imageMediaType:response.imageMediaType,revisedPrompt:response.revisedPrompt}};
        if(response.text) yield {type:"token",data:response.text};
    }
}

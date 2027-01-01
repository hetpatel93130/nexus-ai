import { createModel } from "../factory/ModelFactory";
import { Capability } from "../types/Capability";
import { Provider } from "../types/Provider";
import { TaskType } from "../types/Task";
import type { ModelNode, ModelScores } from "../types/ModelNode";

const scoreKeys:(keyof ModelScores)[]=["reasoning","coding","mathematics","creativity","vision","speed","reliability","instructionFollowing"];
function numeric(value:unknown,min:number,max:number,name:string) {
    if(typeof value!=="number"||!Number.isFinite(value)||value<min||value>max) throw new Error(`Invalid catalog field: ${name}`);
    return value;
}
function nonempty(value:unknown,max:number,name:string):string {
    if(typeof value!=="string"||!value.trim()||value.length>max) throw new Error(`Invalid catalog field: ${name}`);
    return value.trim();
}
function bool(value:unknown,name:string):boolean {
    if(typeof value!=="boolean")throw new Error(`Invalid catalog field: ${name}`);
    return value;
}

/** Explicit, reviewed manifest only. Never activate freshly discovered models automatically. */
export function parseModelManifest(raw:string):ModelNode[] {
    const value=JSON.parse(raw);
    if(!Array.isArray(value)||value.length>40)throw new Error("Model manifest must be an array of at most 40 models.");
    const ids=new Set<string>(),apiIds=new Set<string>();
    return value.map(entry=>{
        if(!entry||typeof entry!=="object")throw new Error("Invalid model entry.");
        const id=nonempty(entry.id,100,"id"), name=nonempty(entry.name,120,"name"),
            apiModel=nonempty(entry.apiModel,200,"apiModel");
        if(!/^[\w.-]+$/.test(id)||!/^[-\w.]+\/[-\w.:]+$/.test(apiModel)||ids.has(id)||apiIds.has(apiModel))
            throw new Error("Invalid or duplicate model identifier.");
        ids.add(id);apiIds.add(apiModel);
        if(entry.provider!==Provider.OPENROUTER)throw new Error("Only the registered OpenRouter adapter is currently supported by this manifest.");
        const source=new URL(nonempty(entry.metadataSource,500,"metadataSource"));
        if(source.protocol!=="https:")throw new Error("Model metadata source must use HTTPS.");
        const verifiedAt=Date.parse(nonempty(entry.verifiedAt,40,"verifiedAt"));
        if(!Number.isFinite(verifiedAt)||verifiedAt>Date.now()+86400000)throw new Error("Invalid metadata verification date.");
        const contextWindow=numeric(entry.limits?.contextWindow,1024,5_000_000,"contextWindow");
        const maxOutputTokens=numeric(entry.limits?.maxOutputTokens,128,contextWindow,"maxOutputTokens");
        if(!Number.isInteger(contextWindow)||!Number.isInteger(maxOutputTokens))throw new Error("Token limits must be integers.");
        const features={streaming:bool(entry.features?.streaming,"streaming"),vision:bool(entry.features?.vision,"vision"),
            json:bool(entry.features?.json,"json"),streamUsage:entry.features?.streamUsage===undefined?false:bool(entry.features.streamUsage,"streamUsage"),tools:false,functionCalling:entry.features?.nativeToolPlanning===undefined?false:bool(entry.features.nativeToolPlanning,"nativeToolPlanning")};
        if(!Array.isArray(entry.capabilities)||!entry.capabilities.every((cap:Capability)=>Object.values(Capability).includes(cap)))
            throw new Error("Invalid model capabilities.");
        const caps=new Set<Capability>(entry.capabilities.filter((cap:Capability)=>![Capability.TOOL_USE,Capability.FUNCTION_CALLING,Capability.AGENT,Capability.IMAGE_GENERATION].includes(cap)));
        caps.add(Capability.CHAT);
        for(const [cap,enabled] of [[Capability.STREAMING,features.streaming],[Capability.VISION,features.vision],
            [Capability.IMAGE_UNDERSTANDING,features.vision],[Capability.JSON,features.json]] as const) {
            if(enabled)caps.add(cap);else caps.delete(cap);
        }
        const scores=Object.fromEntries(scoreKeys.map(key=>[key,numeric(entry.scores?.[key],0,100,key)])) as unknown as ModelScores;
        const model=createModel({id,name,apiModel,provider:Provider.OPENROUTER,features,
            capabilities:[...caps],scores,limits:{contextWindow,maxOutputTokens},
            pricing:{inputPerMillion:numeric(entry.pricing?.inputPerMillion,0,10000,"input pricing"),
                outputPerMillion:numeric(entry.pricing?.outputPerMillion,0,10000,"output pricing")},
            priority:numeric(entry.priority??0,0,1000,"priority")});
        model.metadataSource=source.href;
        model.verifiedAt=new Date(verifiedAt).toISOString();
        if(entry.benchmarks!==undefined) {
            if(!entry.benchmarks||typeof entry.benchmarks!=="object"||Array.isArray(entry.benchmarks))throw new Error("Invalid benchmarks.");
            model.benchmarks={};
            for(const [task,report] of Object.entries(entry.benchmarks) as [TaskType,{score:number;samples:number}][]) {
                if(!Object.values(TaskType).includes(task))throw new Error("Unknown benchmark task.");
                const samples=numeric(report?.samples,1,100000,"benchmark samples");
                if(!Number.isInteger(samples))throw new Error("Benchmark samples must be integral.");
                model.benchmarks[task]={score:numeric(report?.score,0,1,"benchmark score"),samples};
            }
        }
        model.runtime.enabled=entry.enabled===undefined?true:bool(entry.enabled,"enabled");
        return model;
    });
}

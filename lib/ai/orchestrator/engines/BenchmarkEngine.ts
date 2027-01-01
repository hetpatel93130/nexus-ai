import type { AIProvider } from "../../types";
import type { ModelNode } from "../types/ModelNode";
import type { TaskType } from "../types/Task";
export interface BenchmarkCase {
    id:string; task:TaskType; prompt:string;
    /** Evaluator runs on output data; never execute generated code. */
    evaluate:(answer:string)=>number;
}
export interface BenchmarkObservation {id:string;task:TaskType;score:number;latency:number;error:boolean}
export interface BenchmarkReport {modelId:string;observations:BenchmarkObservation[];byTask:Partial<Record<TaskType,{score:number;samples:number}>>}
export class BenchmarkEngine {
    /** Deliberately not called during normal routing; callers explicitly run a budgeted suite. */
    async run(model:ModelNode,provider:AIProvider,cases:BenchmarkCase[],signal?:AbortSignal):Promise<BenchmarkReport> {
        if(cases.length>100||!cases.length)throw new Error("Benchmark suite must contain 1–100 cases.");
        const observations:BenchmarkObservation[]=[];
        for(const item of cases) {
            signal?.throwIfAborted();
            const start=performance.now();
            let score=0,error=false;
            try {
                const result=await provider.generate({model:model.apiModel,messages:[{role:"user",content:item.prompt}],
                    maxTokens:Math.min(model.limits.maxOutputTokens,2048),temperature:0,
                    signal:AbortSignal.any([...(signal?[signal]:[]),AbortSignal.timeout(30000)])});
                const assessed=item.evaluate(result.text);
                score=Number.isFinite(assessed)?Math.max(0,Math.min(1,assessed)):0;
            } catch {signal?.throwIfAborted();error=true;}
            observations.push({id:item.id,task:item.task,score,latency:performance.now()-start,error});
        }
        const byTask:BenchmarkReport["byTask"]={};
        for(const item of observations) {
            const prior=byTask[item.task]??{score:0,samples:0};
            byTask[item.task]={score:(prior.score*prior.samples+item.score)/(prior.samples+1),samples:prior.samples+1};
        }
        return {modelId:model.id,observations,byTask};
    }
}

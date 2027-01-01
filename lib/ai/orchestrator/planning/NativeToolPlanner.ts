import type { GenerateOptions } from "../../types";
import type { ModelRegistry } from "../registry/ModelRegistry";
import type { ProviderResolver } from "../runtime/ProviderResolver";
import type { Task } from "../types/Task";
import { TaskType } from "../types/Task";
import type { ToolStep } from "./ExecutionPlanner";

export type NativeToolName="search_web"|"calculate_expression";
export interface NativeToolCall {name:string;arguments:string}
export interface NativeToolOptions {
    model:string;prompt:string;allowed:NativeToolName[];signal?:AbortSignal;
}

/** Reviewed, opt-in native function calling for difficult planning. The model can
 * only propose a bounded plan for tools the user's request already authorizes. */
export class NativeToolPlanner {
    constructor(private readonly models:ModelRegistry,private readonly providers:ProviderResolver) {}
    async refine(task:Task, options:GenerateOptions, steps:ToolStep[]):Promise<ToolStep[]> {
        const id=process.env.NEXUS_NATIVE_TOOL_PLANNER_MODEL;
        if(!id||task.complexity!=="complex"||steps.length>=2||task.type===TaskType.IMAGE_GENERATION)return steps;
        const model=this.models.get(id);
        if(!model?.runtime.enabled||!model.runtime.healthy||!model.features.functionCalling||
            (process.env.FORCE_PROVIDER&&model.provider!==process.env.FORCE_PROVIDER))return steps;
        const allowed:NativeToolName[]=[];
        if(task.needsLiveSearch&&!steps.some(step=>step.kind==="search"))allowed.push("search_web");
        if((task.type===TaskType.MATH||/\b(?:calculate|compute|convert|how much)\b/i.test(task.prompt))&&!steps.some(step=>step.kind==="calculate"))allowed.push("calculate_expression");
        if(!allowed.length)return steps;
        const cap=process.env.NEXUS_MAX_LLM_REQUEST_USD;
        if(cap!==undefined) {
            const budget=Number(cap),{inputPerMillion,outputPerMillion}=model.pricing;
            if(!Number.isFinite(budget)||budget<0||inputPerMillion===null||outputPerMillion===null||
                (4096*inputPerMillion+256*outputPerMillion)/1_000_000>budget*0.1)return steps;
        }
        try {
            const provider=this.providers.resolve(model);
            if(!provider.planTools)return steps;
            const calls=await provider.planTools({model:model.apiModel,prompt:task.prompt.slice(0,3000),allowed,
                signal:AbortSignal.any([...(options.signal?[options.signal]:[]),AbortSignal.timeout(3500)])});
            const result=[...steps];
            for(const call of calls.slice(0,2)) {
                if(result.length>=2||!allowed.includes(call.name as NativeToolName))continue;
                let args:Record<string,unknown>;
                try {args=JSON.parse(call.arguments);}catch{continue;}
                if(call.name==="calculate_expression"&&!result.some(step=>step.kind==="calculate")&&typeof args.expression==="string") {
                    const expression=args.expression.trim();
                    // Only numbers and arithmetic operators. Never eval or execute model-supplied code.
                    if(expression.length<=120&&/^[\d\s+*/().%^,-]+$/.test(expression)&&/\d/.test(expression))
                        result.push({kind:"calculate",expression});
                } else if(call.name==="search_web"&&!result.some(step=>step.kind==="search")) {
                    // Use the original request, not private file data or a model-invented query.
                    result.push({kind:"search",query:task.prompt.slice(0,2000)});
                }
            }
            return result;
        } catch {
            options.signal?.throwIfAborted();return steps;
        }
    }
}

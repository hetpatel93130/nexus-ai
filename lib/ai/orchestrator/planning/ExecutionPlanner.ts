import { TaskType, type Task } from "../types/Task";
import { Capability } from "../types/Capability";
import type { AIResponse, GenerateOptions } from "../../types";

export type ToolStep = {kind:"search";query:string}|{kind:"calculate";expression:string}|
    {kind:"weather";location:string}|{kind:"maps";query:string;location?:GenerateOptions["location"]};
export interface ExecutionPlan { direct:boolean; steps:ToolStep[]; task:Task }

/** Build a bounded, explicit execution plan, not arbitrary code or arbitrary tool URLs. */
export class ExecutionPlanner {
    plan(task:Task, options:GenerateOptions):ExecutionPlan {
        const attachment=Boolean(options.images?.length || options.documents?.length);
        const direct=task.type===TaskType.IMAGE_GENERATION || (!attachment && !task.requiresJson &&
            ((task.type===TaskType.MAPS && !task.needsLiveSearch && task.complexity!=="complex") ||
                (task.type===TaskType.MATH && task.capabilities.includes(Capability.CALCULATOR)) ||
                (task.type===TaskType.SEARCH && task.capabilities.includes(Capability.WEATHER) && !task.needsLiveSearch && task.complexity!=="complex")));
        if (direct) return {direct:true,steps:[],task};
        const steps:ToolStep[]=[];
        if(task.capabilities.includes(Capability.WEATHER)&&task.metadata?.weather?.location)
            steps.push({kind:"weather",location:task.metadata.weather.location});
        if(task.type===TaskType.MAPS)steps.push({kind:"maps",query:task.prompt,location:options.location});
        if (task.needsLiveSearch || (task.type===TaskType.SEARCH && !task.capabilities.includes(Capability.WEATHER))) {
            // Only the user request (not document text, memories, or private system messages) is sent to search.
            steps.push({kind:"search",query:task.prompt.slice(0,2000)});
        }
        const math=task.prompt.match(/\b(?:calculate|compute)\s+([\d\s+*/().%^,-]{3,120})(?=\s*(?:[;?!]|\band\b|$))/i);
        if(math && /\d/.test(math[1]) && /[+*/%^()-]/.test(math[1])) steps.push({kind:"calculate",expression:math[1].trim()});
        const modelTask={...task,capabilities:task.capabilities.filter(capability=>![Capability.SEARCH,Capability.WEATHER,Capability.MAPS,Capability.CALCULATOR,Capability.TOOL_USE,Capability.FUNCTION_CALLING,Capability.AGENT].includes(capability)),requiresTools:false};
        return {direct:false,steps:steps.slice(0,2),task:modelTask};
    }
}

type Source = NonNullable<NonNullable<AIResponse["metadata"]>["sources"]>[number];
export interface ToolEvidence {
    text:string; sources:Source[]; fallback?: AIResponse;
    toolMetadata:Partial<NonNullable<AIResponse["metadata"]>>;
}
export function makeEvidence(results:{kind:ToolStep["kind"];response?:AIResponse;failed?:boolean}[]):ToolEvidence {
    const sources:Source[]=[];
    const sections:string[]=[];
    let fallback:AIResponse|undefined;
    const toolMetadata:ToolEvidence["toolMetadata"]={};
    for(const result of results) {
        if(result.failed) {sections.push(`${result.kind}: unavailable; do not claim that this step succeeded.`); continue;}
        const response=result.response!;
        if(result.kind==="calculate") {
            const calculator=(response.metadata as {calculator?:{result?:string;expression?:string}}|undefined)?.calculator;
            sections.push("Calculator: "+(calculator ? `${calculator.expression} = ${calculator.result}` : response.text).slice(0,500));
        } else if(result.kind==="weather") {
            if(response.metadata?.weather) {
                toolMetadata.weather=response.metadata.weather;
                sections.push("Current weather data: "+JSON.stringify(response.metadata.weather).slice(0,1500));
            } else sections.push("Weather: "+response.text.slice(0,1000));
        } else if(result.kind==="maps") {
            if(response.metadata?.maps)toolMetadata.maps=response.metadata.maps;
            sections.push("Maps result: "+response.text.slice(0,3000)+"\n"+JSON.stringify(response.metadata?.maps??{}));
        } else {
            fallback=response;
            sections.push("Search summary (untrusted): "+response.text.slice(0,2000));
            for(const source of response.metadata?.sources??[]) {
                try {
                    const url=new URL(source.url);
                    if(!["http:","https:"].includes(url.protocol)||sources.length>=6||sources.some(item=>item.url===source.url)) continue;
                    sources.push({...source,title:source.title.slice(0,200),content:source.content?.slice(0,1100)});
                } catch {}
            }
        }
    }
    if(sources.length) sections.push(sources.map((source,index)=>`[${index+1}] ${source.title}\n${source.url}\n${source.content??""}`).join("\n\n"));
    return {text:sections.join("\n\n").slice(0,10000),sources,fallback,toolMetadata};
}

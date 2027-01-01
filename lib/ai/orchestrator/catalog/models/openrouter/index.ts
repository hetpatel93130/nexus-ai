import { parseModelManifest } from "../../ValidatedCatalog";

// Reviewed public OpenRouter metadata (2027-01-01). Scores are conservative
// routing priors, not measured Nexus benchmark results.
const profile = (id:string,name:string,apiModel:string,input:number,output:number,vision:boolean,
    scores:{reasoning:number;coding:number;mathematics:number;creativity:number;vision:number;speed:number;reliability:number;instructionFollowing:number}) => ({
    id,name,apiModel,provider:"openrouter",metadataSource:"https://openrouter.ai/"+apiModel,
    verifiedAt:"2027-01-01",pricing:{inputPerMillion:input,outputPerMillion:output},
    // Deliberately below published capacities; protect request size and output spend.
    limits:{contextWindow:131072,maxOutputTokens:8192},
    features:{streaming:true,vision,json:true,streamUsage:true},
    capabilities:["chat","reasoning","coding","mathematics","summarization"],
    scores,priority:0,
});
const priors={reasoning:75,coding:75,mathematics:75,creativity:75,vision:75,speed:80,reliability:80,instructionFollowing:75};

export const economyCatalog = () => parseModelManifest(JSON.stringify([
    profile("openrouter-gpt-6-luna","GPT-6 Luna","openai/gpt-6-luna",0.10,0.50,true,
        {...priors,reasoning:82,coding:82,instructionFollowing:83}),
    profile("openrouter-claude-haiku-5.5","Claude Haiku 5.5","anthropic/claude-haiku-5.5",0.10,0.50,true,
        {...priors,creativity:85,instructionFollowing:84}),
    profile("openrouter-gemini-25-flash-lite","Gemini 2.5 Flash Lite","google/gemini-2.5-flash-lite",0.10,0.40,true,
        {...priors,vision:83,speed:90}),
    profile("openrouter-gemini-31-flash-lite","Gemini 3.1 Flash Lite","google/gemini-3.1-flash-lite",0.25,1.50,true,
        {...priors,vision:87,reasoning:80,coding:78,speed:88}),
    profile("openrouter-deepseek-v4-flash","DeepSeek V4 Flash 0731","deepseek/deepseek-v4-flash-0731",0.0458,0.27,false,
        {...priors,reasoning:83,coding:85,mathematics:85,vision:0,speed:85}),
    profile("openrouter-qwen-3.7-plus","Qwen 3.7 Plus","qwen/qwen3.7-plus",0.32,1.28,true,
        {...priors,coding:82,vision:86,reasoning:81}),
]));

export default economyCatalog();

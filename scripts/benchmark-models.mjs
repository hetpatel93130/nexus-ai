// Explicit operator-only paid benchmark. Nothing is executed during startup or test runs.
import { parseModelManifest } from "../lib/ai/orchestrator/catalog/ValidatedCatalog.ts";
import { BenchmarkEngine } from "../lib/ai/orchestrator/engines/BenchmarkEngine.ts";
import { OpenRouterProvider } from "../lib/ai/providers/openrouter.ts";
import { TaskType } from "../lib/ai/orchestrator/types/Task.ts";

if(process.env.NEXUS_RUN_PAID_BENCHMARKS!=="true"||!process.env.OPENROUTER_API_KEY||!process.env.NEXUS_MODEL_CATALOG_JSON){
    throw new Error("Paid benchmark disabled. Configure an approved model manifest and explicitly enable NEXUS_RUN_PAID_BENCHMARKS.");
}
const models=parseModelManifest(process.env.NEXUS_MODEL_CATALOG_JSON).filter(model=>model.runtime.enabled);
if(models.length>5)throw new Error("Benchmark at most five enabled models per run.");
const normal=text=>text.trim().toLowerCase().replace(/[.!]$/,"");
const exact=expected=>answer=>Number(normal(answer)===expected);
const cases=[
    {id:"arithmetic",task:TaskType.MATH,prompt:"Answer only the number: 17 × 23.",evaluate:exact("391")},
    {id:"algebra",task:TaskType.MATH,prompt:"Answer only the number: solve 3x + 5 = 26.",evaluate:exact("7")},
    {id:"logic",task:TaskType.REASONING,prompt:"All artists are readers. No readers are robots. Can any artist be a robot? Answer only yes or no.",evaluate:exact("no")},
    {id:"code-output",task:TaskType.CODE,prompt:"What is the output of Python len(set([1,1,2,3]))? Answer only the integer.",evaluate:exact("3")},
    {id:"structured",task:TaskType.CHAT,prompt:'Return only a JSON object with key "number" and numeric value 7.',evaluate:answer=>{try{return Number(JSON.parse(answer).number===7);}catch{return 0;}}},
    {id:"summary",task:TaskType.SUMMARIZATION,prompt:"Summarize in one sentence: A bus has 20 passengers. Five get off. Three get on. State the final number.",evaluate:answer=>Number(/\b18\b/.test(answer))},
];
const provider=new OpenRouterProvider(),engine=new BenchmarkEngine();
for(const model of models) {
    // Console output is local operator evidence; the script never auto-activates a model.
    console.log(JSON.stringify(await engine.run(model,provider,cases)));
}

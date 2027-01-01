import type { ChatMessage } from "../../types";
import type { Task } from "../types/Task";
/** Last-resort context fit. Never drop server instructions or the latest user request.
 * Uses the same conservative estimate as TaskAnalyzer, not an exact tokenizer. */
export class ContextBudgetEngine {
    compact(messages:ChatMessage[],task:Task,maxContext:number) {
        const size=(message:ChatMessage)=>Math.ceil((message.content.length+16)/2);
        const fullCost=messages.reduce((sum,message)=>sum+size(message),0);
        const fixedCost=Math.max(768,task.estimatedTokens-fullCost);
        const allowance=maxContext-fixedCost-(task.estimatedOutputTokens??2048);
        const latest=messages.map(message=>message.role).lastIndexOf("user");
        const mandatory=new Set(messages.flatMap((message,index)=>message.role==="system"||index>=latest?[index]:[]));
        let used=[...mandatory].reduce((sum,index)=>sum+size(messages[index]),0);
        if(latest<0||used>allowance)return null;
        for(let i=latest-1;i>=0;i--) {
            if(mandatory.has(i))continue;
            // Preserve contiguous recent non-system history; do not cherry-pick older turns.
            const cost=size(messages[i]);
            if(used+cost>allowance)break;
            mandatory.add(i);used+=cost;
        }
        // Avoid starting the retained conversational history with a detached answer.
        const first=[...mandatory].sort((a,b)=>a-b).find(index=>messages[index].role!=="system");
        if(first!==undefined&&first<latest&&messages[first].role==="assistant"){mandatory.delete(first);used-=size(messages[first]);}
        const kept=messages.filter((_,index)=>mandatory.has(index));
        return {messages:kept,estimatedTokens:fixedCost+used,omitted:messages.length-kept.length};
    }
}

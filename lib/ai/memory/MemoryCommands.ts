import type { AIResponse } from "../types";
import { memoryExtractor } from "./MemoryExtractor";
import { MemoryEngine } from "./MemoryEngine";
import { MemoryOperation } from "./types";

export async function executeMemoryCommand(prompt:string,userId?:string):Promise<AIResponse|null> {
    const list=/^(?:show (?:my )?memories|what do you remember about me)[?!.]?$/i.test(prompt.trim());
    const clear=/^forget (?:all memories|everything you remember about me)[?!.]?$/i.test(prompt.trim());
    const decision=memoryExtractor.extract(prompt);
    const explicit=/^remember\s+/i.test(prompt.trim())||list||clear||decision.operation!==MemoryOperation.IGNORE;
    if(!explicit)return null;
    const reply=(text:string):AIResponse=>({text,metadata:{provider:"nexus",model:"Memory",apiModel:"memory"}});
    if(!userId)return reply("Sign in to manage saved memories.");
    if(process.env.NEXUS_MEMORY_ENABLED==="false")return reply("Memory is disabled.");
    try {
        const {prismaMemoryRepository}=await import("./repositories/PrismaMemoryRepository");
        if(clear){await prismaMemoryRepository.deleteAll(userId);return reply("Your saved memories have been deleted.");}
        if(list){
            const memories=await prismaMemoryRepository.getRelevant(userId,100);
            return reply(memories.length?memories.map(memory=>`- ${memory.key}: ${memory.value}`).join("\n")+
                "\n\nUse ‘forget memory-key’ or ‘forget all memories’ to delete saved information.":"You have no saved memories.");
        }
        if(decision.operation===MemoryOperation.IGNORE)return reply(decision.reason);
        const engine=new MemoryEngine(prismaMemoryRepository);
        await engine.process(userId,prompt);
        return reply(decision.operation===MemoryOperation.DELETE? `Memory “${decision.memory?.key}” has been removed if it existed.`:
            `Saved memory “${decision.memory?.key}”. You can ask what I remember or forget it at any time.`);
    } catch {return reply("I could not update or retrieve your saved memories. Please try again.");}
}

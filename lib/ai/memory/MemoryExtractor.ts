import { MemoryOperation, MemoryType, type MemoryDecision } from "./types";
import { createHash } from "node:crypto";

/** Persist only explicit user-directed memories. Never infer durable data from ordinary chat. */
export class MemoryExtractor {
    extract(userMessage:string):MemoryDecision {
        const text=userMessage.trim();
        const forget=text.match(/^forget\s+(?:memory\s+)?([\w.-]{1,80})[.!]?$/i);
        if(forget)return {operation:MemoryOperation.DELETE,reason:"Explicit deletion",memory:{key:forget[1].toLowerCase().replace(/[.!]$/,"")}};
        const requested=text.match(/^remember\s+(?:that\s+)?([\s\S]+)$/i);
        if(!requested)return {operation:MemoryOperation.IGNORE,reason:"No explicit memory request"};
        const value=requested[1].trim();
        if(!value||value.length>500||/\b(?:password|passcode|otp|api[ _-]?key|private key|secret key|credit card number|access token|seed phrase)\b/i.test(value))
            return {operation:MemoryOperation.IGNORE,reason:"Memory must be short and must not contain credentials or secrets."};
        const explicit=value.match(/^([\w.-]{1,60})\s*:\s*([\s\S]+)$/);
        const name=value.match(/^my name is\s+(.+)$/i);
        const key=explicit?explicit[1].toLowerCase():name?"name":"note-"+createHash("sha256").update(value.toLowerCase()).digest("hex").slice(0,16);
        return {operation:MemoryOperation.CREATE,reason:"Explicit user request",
            memory:{type:MemoryType.SEMANTIC,key,value:explicit?explicit[2].trim():name?name[1].trim():value,confidence:1,importance:8}};
    }
}
export const memoryExtractor=new MemoryExtractor();

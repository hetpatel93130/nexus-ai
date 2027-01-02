import { generateId } from "@/lib/utils/generateId";
import type { ChatAttachment } from "@/types/chat";

const allowed = new Set([
    "image/png","image/jpeg","image/webp","image/gif","application/pdf",
    "application/msword","application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
]);
export function addAttachments(files:ChatAttachment[], incoming:File[]) {
    const next=[...files];
    let bytes=files.reduce((sum,file)=>sum+file.size,0);
    for(const file of incoming){
        if(!file.size || next.length>=8 || bytes+file.size>20*1024*1024) continue;
        if(!allowed.has(file.type)&&!file.type.startsWith("text/")) continue;
        if(next.some(f=>f.name===file.name&&f.size===file.size&&f.file.lastModified===file.lastModified)) continue;
        next.push({id:generateId(),name:file.name,type:file.type,size:file.size,url:URL.createObjectURL(file),file});
        bytes+=file.size;
    }
    return {next, notice:next.length-files.length===incoming.length?"":"Skipped duplicate, empty, unsupported or oversized files. Use up to 8 files and 20 MB total."};
}

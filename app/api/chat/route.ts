import { AttachmentMapper } from "@/lib/ai/attachments/AttachmentMapper";
import { chatService } from "@/lib/chat/service";
import { validateChatInput } from "@/lib/server/chat/validateChatInput";
import { readBoundedBody } from "@/lib/server/chat/readBoundedBody";
import { admitRequest, admissionErrorResponse, releaseOnFinish } from "@/lib/server/usage/admitRequest";
import { AdmissionError, estimateWork } from "@/lib/server/usage/UsagePolicy";
import { TaskAnalyzer } from "@/lib/ai/orchestrator/engines/TaskAnalyzer";
import { TaskType } from "@/lib/ai/orchestrator/types/Task";
import type { ChatMessage } from "@/lib/ai";

const MAX_TOTAL_FILE_SIZE = 20 * 1024 * 1024;
const MAX_FILES = 8;
const ALLOWED_TYPES = [
    "image/png","image/jpeg","image/webp","image/gif",
    "application/pdf","text/","application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const analyzer = new TaskAnalyzer();

export async function POST(request: Request) {
    let admission: Awaited<ReturnType<typeof admitRequest>> | undefined;
    try {
        const contentType = request.headers.get("content-type") ?? "";
        const json = contentType.includes("application/json");
        const multipart = contentType.includes("multipart/form-data");
        if (!json && !multipart) throw new AdmissionError(415,"Unsupported request content type.");
        const bytes = await readBoundedBody(request,json ? 1_000_000 : MAX_TOTAL_FILE_SIZE + 1_000_000);
        let messages: ChatMessage[], location: {latitude:number;longitude:number} | undefined;
        let files: File[] = [];
        try {
            if (json) {
                const body=JSON.parse(new TextDecoder().decode(bytes));
                messages=body?.messages;
                location=body?.location;
            } else {
                const form=await new Response(bytes,{headers:{"Content-Type":contentType}}).formData();
                messages=JSON.parse(String(form.get("messages") ?? ""));
                const rawLocation=form.get("location");
                location=typeof rawLocation === "string" ? JSON.parse(rawLocation) : undefined;
                files=form.getAll("files").filter((part):part is File=>part instanceof File);
            }
        } catch { throw new AdmissionError(400,"Invalid conversation payload."); }
        const invalid=validateChatInput(messages,location);
        if (invalid) throw new AdmissionError(400,invalid);
        if (files.length>MAX_FILES || files.reduce((sum,file)=>sum+file.size,0)>MAX_TOTAL_FILE_SIZE) {
            throw new AdmissionError(413,"Attachments exceed the total upload limit.");
        }
        for(const file of files) {
            if(!ALLOWED_TYPES.some(type=>type.endsWith("/") ? file.type.startsWith(type) : file.type===type))
                throw new AdmissionError(400,"Unsupported attachment type.");
        }
        const prompt=messages.findLast(message=>message.role==="user")!.content;
        const imageCount=files.filter(file=>file.type.startsWith("image/")).length;
        const image=analyzer.analyze(prompt,imageCount,{messages}).type===TaskType.IMAGE_GENERATION;
        const work=estimateWork(messages.reduce((sum,message)=>sum+message.content.length,0),files.length,image);
        admission=await admitRequest(request,work);
        // Admission occurs before decompression/document parsing or provider work.
        const attachments=await AttachmentMapper.fromFiles(files);
        const stream=chatService.streamConversation(messages,attachments.images,attachments.documents,
            location,admission.identity.userId,request.signal,image);
        const headers=new Headers({
            "Content-Type":"application/x-ndjson; charset=utf-8",
            "Cache-Control":"no-cache, no-transform",
            "X-Accel-Buffering":"no",
        });
        if (admission.identity.cookie) headers.append("Set-Cookie",admission.identity.cookie);
        return new Response(releaseOnFinish(stream,admission.release),{status:200,headers});
    } catch(error) {
        await admission?.release();
        const response=admissionErrorResponse(error);
        if(admission?.identity.cookie) response.headers.append("Set-Cookie",admission.identity.cookie);
        return response;
    }
}

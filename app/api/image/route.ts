import { admitRequest,admissionErrorResponse } from "@/lib/server/usage/admitRequest";
import { AdmissionError,estimateWork } from "@/lib/server/usage/UsagePolicy";
import { readBoundedBody } from "@/lib/server/chat/readBoundedBody";
import { imageManager } from "@/lib/ai/image/ImageManager";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function POST(request:Request) {
    let admission:Awaited<ReturnType<typeof admitRequest>>|undefined;
    try {
        if(!request.headers.get("content-type")?.includes("application/json"))throw new AdmissionError(415,"Expected JSON.");
        const raw=await readBoundedBody(request,32_000);
        let prompt:unknown;
        try {prompt=JSON.parse(new TextDecoder().decode(raw)).prompt;}
        catch {throw new AdmissionError(400,"Invalid image prompt.");}
        if(typeof prompt!=="string"||!prompt.trim()||prompt.length>6000)throw new AdmissionError(400,"Image prompt must contain 1–6000 characters.");
        admission=await admitRequest(request,estimateWork(prompt.length,0,true));
        const result=await imageManager.generate({prompt,signal:request.signal});
        const headers=new Headers({"Cache-Control":"private, no-store"});
        if(admission.identity.cookie)headers.append("Set-Cookie",admission.identity.cookie);
        return Response.json(result,{headers});
    } catch(error){
        const response=admissionErrorResponse(error);
        if(admission?.identity.cookie)response.headers.append("Set-Cookie",admission.identity.cookie);
        return response;
    } finally{await admission?.release();}
}

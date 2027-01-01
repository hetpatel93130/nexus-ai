import { NextResponse } from "next/server";
import { TavilyProvider } from "@/lib/search";
import { admitRequest, admissionErrorResponse } from "@/lib/server/usage/admitRequest";
import { AdmissionError, estimateWork } from "@/lib/server/usage/UsagePolicy";

export async function GET(request: Request) {
    let admission: Awaited<ReturnType<typeof admitRequest>> | undefined;
    try {
        const query = new URL(request.url).searchParams.get("q")?.trim();
        if (!query || query.length > 2000) throw new AdmissionError(400,"Search requires a valid query.");
        admission=await admitRequest(request,estimateWork(query.length));
        const result=await new TavilyProvider().search(query,AbortSignal.any([request.signal,AbortSignal.timeout(30000)]));
        const response=NextResponse.json(result,{headers:{"Cache-Control":"no-store"}});
        if(admission.identity.cookie) response.headers.append("Set-Cookie",admission.identity.cookie);
        return response;
    } catch(error) {
        return admissionErrorResponse(error);
    } finally { await admission?.release(); }
}

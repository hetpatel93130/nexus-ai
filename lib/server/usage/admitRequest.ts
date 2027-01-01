import { resolveRequestIdentity } from "./RequestIdentity";
import { estimateWork, AdmissionError, type UsageWork } from "./UsagePolicy";
import { UsageService } from "./UsageService";
import { PrismaUsageRepository } from "./PrismaUsageRepository";

const service = new UsageService(new PrismaUsageRepository());
export async function admitRequest(request:Request, work:UsageWork = estimateWork(1000)) {
    let identity;
    try {
        identity = await resolveRequestIdentity(request);
        const admission = await service.admit(identity,work);
        return { ...admission, identity };
    } catch (error) {
        if (error instanceof AdmissionError) {error.cookie=identity?.cookie;throw error;}
        throw new AdmissionError(503,"Usage service temporarily unavailable. Please try again.");
    }
}
export function admissionErrorResponse(error:unknown) {
    return error instanceof AdmissionError
        ? new Response(error.message,{status:error.status,headers:{"Cache-Control":"no-store",...(error.cookie?{"Set-Cookie":error.cookie}:{}),...(error.code?{"X-Nexus-Error":error.code}:{})}})
        : new Response("Nexus could not process this request.",{status:500});
}
export function releaseOnFinish(stream: ReadableStream<Uint8Array>, release: () => Promise<void>) {
    const reader=stream.getReader();
    return new ReadableStream<Uint8Array>({
        async pull(controller) {
            try {
                const next=await reader.read();
                if (next.done) { controller.close(); await release(); }
                else controller.enqueue(next.value);
            } catch (error) { controller.error(error); await release(); }
        },
        async cancel(reason) { try { await reader.cancel(reason); } finally { await release(); } },
    });
}

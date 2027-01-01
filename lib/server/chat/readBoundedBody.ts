import { AdmissionError } from "../usage/UsagePolicy";
export async function readBoundedBody(request: Request, maxBytes: number): Promise<Uint8Array<ArrayBuffer>> {
    const declared = request.headers.get("content-length");
    if (declared !== null && (!/^\d+$/.test(declared) || Number(declared)>maxBytes)) {
        throw new AdmissionError(413,"Request body exceeds the allowed size.");
    }
    if (!request.body) throw new AdmissionError(400,"Request body is required.");
    const reader=request.body.getReader(), parts: Uint8Array[]=[];
    let size=0;
    try {
        while(true) {
            request.signal.throwIfAborted();
            const next=await reader.read();
            if(next.done) break;
            size+=next.value.byteLength;
            if(size>maxBytes) { await reader.cancel(); throw new AdmissionError(413,"Request body exceeds the allowed size."); }
            parts.push(next.value);
        }
        const result=new Uint8Array(size);
        let offset=0;
        for(const part of parts){result.set(part,offset);offset+=part.length;}
        return result;
    } finally { reader.releaseLock(); }
}

import { resolveRequestIdentity } from "@/lib/server/usage/RequestIdentity";
import { entitlements } from "@/lib/server/usage/EntitlementRepository";
import { admissionErrorResponse } from "@/lib/server/usage/admitRequest";

export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(request:Request) {
    try {
        const identity=await resolveRequestIdentity(request);
        const status=await entitlements.status(identity);
        const headers=new Headers({"Cache-Control":"private, no-store"});
        if(identity.cookie)headers.append("Set-Cookie",identity.cookie);
        return Response.json(status,{headers});
    } catch(error) {return admissionErrorResponse(error);}
}

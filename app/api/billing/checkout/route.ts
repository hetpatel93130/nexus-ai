import { resolveRequestIdentity } from "@/lib/server/usage/RequestIdentity";
import { AdmissionError } from "@/lib/server/usage/UsagePolicy";
import { admissionErrorResponse } from "@/lib/server/usage/admitRequest";
import { assertSameOrigin,razorpayBilling } from "@/lib/server/billing/RazorpayBilling";
export const runtime="nodejs";
export async function POST(request:Request) {
    try {
        assertSameOrigin(request);
        const identity=await resolveRequestIdentity(request);
        if(!identity.userId)throw new AdmissionError(401,"Sign in with Google to purchase Nexus Pro.");
        const url=await razorpayBilling.checkout(identity.userId);
        const headers=new Headers({"Cache-Control":"no-store"});
        if(identity.cookie)headers.append("Set-Cookie",identity.cookie);
        return Response.json({url},{headers});
    } catch(error){return admissionErrorResponse(error);}
}

import { resolveRequestIdentity } from "@/lib/server/usage/RequestIdentity";
import { AdmissionError } from "@/lib/server/usage/UsagePolicy";
import { admissionErrorResponse } from "@/lib/server/usage/admitRequest";
import { assertSameOrigin,razorpayBilling } from "@/lib/server/billing/RazorpayBilling";
export const runtime="nodejs";
export async function POST(request:Request) {
    try {
        assertSameOrigin(request);
        const identity=await resolveRequestIdentity(request);
        if(!identity.userId)throw new AdmissionError(401,"Sign in to manage Nexus Pro.");
        await razorpayBilling.cancel(identity.userId);
        return Response.json({cancelAtEnd:true},{headers:{"Cache-Control":"no-store"}});
    } catch(error){return admissionErrorResponse(error);}
}

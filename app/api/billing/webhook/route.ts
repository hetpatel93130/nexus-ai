import { readBoundedBody } from "@/lib/server/chat/readBoundedBody";
import { AdmissionError } from "@/lib/server/usage/UsagePolicy";
import { admissionErrorResponse } from "@/lib/server/usage/admitRequest";
import { verifyWebhook,razorpayBilling } from "@/lib/server/billing/RazorpayBilling";
export const runtime="nodejs";
export async function POST(request:Request) {
    try {
        const bytes=await readBoundedBody(request,256_000);
        if(!verifyWebhook(bytes,request.headers.get("x-razorpay-signature"),process.env.RAZORPAY_WEBHOOK_SECRET??"")||!process.env.RAZORPAY_PLAN_ID)
            throw new AdmissionError(401,"Invalid webhook signature.");
        let event:unknown;
        try {event=JSON.parse(new TextDecoder().decode(bytes));} catch {throw new AdmissionError(400,"Invalid webhook JSON.");}
        await razorpayBilling.processEvent(event,process.env.RAZORPAY_PLAN_ID);
        return Response.json({received:true});
    } catch(error){return admissionErrorResponse(error);}
}

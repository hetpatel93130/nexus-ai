import { createHmac, timingSafeEqual } from "node:crypto";
import type { PrismaClient } from "@prisma/client";
import { AdmissionError } from "../usage/UsagePolicy";
import { configuredImageCatalog } from "../../ai/image/ImageCatalog";
import { PRO_PRICE_INR } from "../usage/EntitlementPolicy";

export const billingConfigured=()=>Boolean(
    process.env.RAZORPAY_KEY_ID&&process.env.RAZORPAY_KEY_SECRET&&process.env.RAZORPAY_PLAN_ID&&process.env.RAZORPAY_WEBHOOK_SECRET);
export function checkoutEnabled() {
    try{return process.env.NEXUS_BILLING_ENABLED==="true"&&billingConfigured()&&process.env.NEXUS_IMAGE_GENERATION_ENABLED==="true"&&configuredImageCatalog().length>0;}catch{return false;}
}
const amount=PRO_PRICE_INR*100;
const validId=(value:unknown,prefix:string):value is string=>typeof value==="string"&&new RegExp("^"+prefix+"_[A-Za-z0-9]{4,64}$").test(value);
function checkoutURL(value:unknown):string {
    if(typeof value!=="string")throw new Error("Missing checkout URL");
    const url=new URL(value);
    if(url.protocol!=="https:"||url.username||url.password||url.port||!["rzp.io","rzp.in","razorpay.com","api.razorpay.com"].includes(url.hostname))
        throw new Error("Invalid Razorpay checkout URL");
    return url.href;
}
export function verifyWebhook(raw:Uint8Array,signature:string|null,secret:string):boolean {
    if(!secret||!signature||!/^([0-9a-f]{64})$/i.test(signature))return false;
    return timingSafeEqual(Buffer.from(signature,"hex"),createHmac("sha256",secret).update(raw).digest());
}
export function assertMonthlyPlan(plan:{id?:unknown;period?:unknown;interval?:unknown;item?:{amount?:unknown;currency?:unknown}},id:string) {
    if(plan.id!==id||plan.period!=="monthly"||plan.interval!==1||plan.item?.amount!==amount||plan.item?.currency!=="INR")
        throw new AdmissionError(503,"Nexus Pro billing is not configured for ₹300 per month.");
}
export function assertSameOrigin(request:Request) {
    const origin=request.headers.get("origin");
    if(request.headers.get("sec-fetch-site")==="cross-site"||!origin||origin!==new URL(process.env.NEXTAUTH_URL||request.url).origin)
        throw new AdmissionError(403,"Invalid checkout request origin.");
}
type SubscriptionRow={providerId:string|null;checkoutUrl:string|null;checkoutExpiresAt:Date|null;periodEnd:Date|null;cancelAtEnd:boolean};
type GatewaySubscription={id:string;plan_id:string;status:string;short_url?:string;expire_by?:number;has_scheduled_changes?:boolean};
async function gateway<T>(path:string,body?:object):Promise<T> {
    if(!billingConfigured())throw new AdmissionError(503,"Secure checkout is not available yet.");
    const res=await fetch("https://api.razorpay.com/v1/"+path,{
        method:body?"POST":"GET",headers:{Authorization:"Basic "+Buffer.from(process.env.RAZORPAY_KEY_ID+":"+process.env.RAZORPAY_KEY_SECRET).toString("base64"),"Content-Type":"application/json"},
        body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(6000),cache:"no-store",
    });
    if(!res.ok)throw new AdmissionError(502,"Payment service temporarily unavailable.");
    return res.json() as Promise<T>;
}
export class RazorpayBilling {
    constructor(private readonly database:()=>Promise<PrismaClient>=async()=> (await import("../../prisma")).prisma) {}
    async checkout(userId:string,now=new Date()) {
        if(!checkoutEnabled())throw new AdmissionError(503,"Secure checkout is not available yet.");
        const db=await this.database();
        return db.$transaction(async tx=>{
            await tx.$queryRaw`INSERT INTO "ProSubscription" ("userId") VALUES (${userId}) ON CONFLICT ("userId") DO NOTHING RETURNING "userId"`;
            const [row]=await tx.$queryRaw<SubscriptionRow[]>`SELECT "providerId","checkoutUrl","checkoutExpiresAt","periodEnd","cancelAtEnd" FROM "ProSubscription" WHERE "userId"=${userId} FOR UPDATE`;
            if(row.periodEnd&&row.periodEnd>now)throw new AdmissionError(409,"You already have Nexus Pro.");
            if(row.providerId&&validId(row.providerId,"sub")) {
                // Reuse an unexpired link. Never create another subscription while the previous one may charge.
                const existing=await gateway<GatewaySubscription>("subscriptions/"+row.providerId);
                if(existing.status==="created"&&row.checkoutUrl&&row.checkoutExpiresAt&&row.checkoutExpiresAt>now)
                    return checkoutURL(row.checkoutUrl);
                if(!["cancelled","completed","expired"].includes(existing.status))
                    throw new AdmissionError(409,"Your existing subscription is awaiting confirmation or cancellation. Please check your payment status.");
            }
            const planId=process.env.RAZORPAY_PLAN_ID!;
            if(!validId(planId,"plan"))throw new AdmissionError(503,"Invalid billing plan.");
            const plan=await gateway<Parameters<typeof assertMonthlyPlan>[0]>("plans/"+planId);
            assertMonthlyPlan(plan,planId);
            const expire=Math.floor(now.getTime()/1000)+1800;
            const created=await gateway<GatewaySubscription>("subscriptions",{
                plan_id:planId,quantity:1,total_count:12,customer_notify:true,expire_by:expire,
            });
            if(!validId(created.id,"sub")||created.plan_id!==planId||created.status!=="created")throw new AdmissionError(502,"Invalid subscription response.");
            const url=checkoutURL(created.short_url);
            await tx.$queryRaw`UPDATE "ProSubscription" SET "providerId"=${created.id},"checkoutUrl"=${url},"checkoutExpiresAt"=${new Date(expire*1000)},"cancelAtEnd"=FALSE,"updatedAt"=${now} WHERE "userId"=${userId} RETURNING "userId"`;
            return url;
        },{maxWait:4000,timeout:22000});
    }
    async cancel(userId:string) {
        const db=await this.database();
        await db.$transaction(async tx=>{
            const [row]=await tx.$queryRaw<SubscriptionRow[]>`SELECT "providerId","periodEnd","cancelAtEnd" FROM "ProSubscription" WHERE "userId"=${userId} FOR UPDATE`;
            if(!row?.providerId||!validId(row.providerId,"sub"))throw new AdmissionError(404,"No subscription found.");
            if(row.cancelAtEnd)return;
            const paid=Boolean(row.periodEnd&&row.periodEnd>new Date());
            const result=await gateway<GatewaySubscription>("subscriptions/"+row.providerId+"/cancel",{cancel_at_cycle_end:paid});
            if(result.id!==row.providerId)throw new AdmissionError(502,"Cancellation could not be confirmed.");
            await tx.$queryRaw`UPDATE "ProSubscription" SET "cancelAtEnd"=TRUE,"checkoutUrl"=NULL,"updatedAt"=CURRENT_TIMESTAMP WHERE "userId"=${userId} RETURNING "userId"`;
        },{maxWait:4000,timeout:12000});
    }
    async processEvent(event:unknown,planId:string) {
        if(!event||typeof event!=="object")throw new AdmissionError(400,"Invalid webhook.");
        const e=event as {event?:string;payload?:{subscription?:{entity?:Record<string,unknown>};payment?:{entity?:Record<string,unknown>};refund?:{entity?:Record<string,unknown>}}};
        const db=await this.database();
        if(e.event==="refund.processed") {
            const refund=e.payload?.refund?.entity;
            if(!refund||!validId(refund.payment_id,"pay")||refund.status!=="processed"||refund.amount!==amount)return;
            const paymentId=refund.payment_id;
            await db.$transaction(async tx=>{
                // Lock payment before subscription; charge processing uses the same order.
                await tx.$queryRaw`INSERT INTO "ProPayment" ("id","refunded") VALUES (${paymentId},TRUE) ON CONFLICT ("id") DO UPDATE SET "refunded"=TRUE RETURNING "id"`;
                await tx.$queryRaw`UPDATE "ProSubscription" SET "periodEnd"=LEAST("periodEnd",CURRENT_TIMESTAMP) WHERE "lastPaymentId"=${paymentId} RETURNING "userId"`;
            });
            return;
        }
        const sub=e.payload?.subscription?.entity;
        if(!sub||!validId(sub.id,"sub")||sub.plan_id!==planId)return;
        const providerId=sub.id;
        if(e.event==="subscription.cancelled"||e.event==="subscription.completed") {
            await db.$queryRaw`UPDATE "ProSubscription" SET "cancelAtEnd"=TRUE,"checkoutUrl"=NULL WHERE "providerId"=${providerId} RETURNING "userId"`;
            return;
        }
        if(e.event!=="subscription.charged")return;
        const payment=e.payload?.payment?.entity;
        if(!payment||!validId(payment.id,"pay")||payment.status!=="captured"||payment.amount!==amount||payment.currency!=="INR"||
            sub.quantity!==1||!Number.isSafeInteger(sub.current_start)||!Number.isSafeInteger(sub.current_end))
            throw new AdmissionError(400,"Invalid paid billing event.");
        const paymentId=payment.id,start=new Date(Number(sub.current_start)*1000),end=new Date(Number(sub.current_end)*1000);
        if(!Number.isFinite(start.getTime())||!Number.isFinite(end.getTime())||end<=start||end.getTime()-start.getTime()>32*86400000)
            throw new AdmissionError(400,"Invalid billing period.");
        await db.$transaction(async tx=>{
            const [charge]=await tx.$queryRaw<Array<{refunded:boolean}>>`INSERT INTO "ProPayment" ("id") VALUES (${paymentId}) ON CONFLICT ("id") DO UPDATE SET "id"=EXCLUDED."id" RETURNING "refunded"`;
            if(charge.refunded)return;
            // Only a verified captured ₹300 charge for a known subscription activates a new cycle.
            // Duplicate/out-of-order webhooks cannot replenish monthly counters.
            await tx.$queryRaw`UPDATE "ProSubscription" SET "periodStart"=${start},"periodEnd"=${end},"lastPaymentId"=${paymentId},"messages"=0,"images"=0,"checkoutUrl"=NULL,"updatedAt"=CURRENT_TIMESTAMP
                WHERE "providerId"=${providerId} AND ("periodEnd" IS NULL OR "periodEnd"<${end}) AND ("lastPaymentId" IS NULL OR "lastPaymentId"<>${paymentId}) RETURNING "userId"`;
        });
    }
}
export const razorpayBilling=new RazorpayBilling();

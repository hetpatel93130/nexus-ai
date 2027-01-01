import { randomUUID } from "node:crypto";
import { billingConfigured,checkoutEnabled } from "../billing/RazorpayBilling";
import { configuredImageCatalog } from "../../ai/image/ImageCatalog";
import type { Prisma, PrismaClient } from "@prisma/client";
import { AdmissionError, type UsageIdentity, type UsageWork } from "./UsagePolicy";
import { FREE_MESSAGES, FREE_IMAGES, PRO_MESSAGES, PRO_IMAGES, type Allowance } from "./EntitlementPolicy";

type Counts={messages:number;images:number};
type Grant=Counts&{id:string};
type Paid=Counts&{periodEnd:Date|null;periodStart:Date|null;cancelAtEnd:boolean};
const limits=(counts:Counts,messageLimit:number,imageLimit:number)=>({
    messagesLeft:Math.max(0,messageLimit-counts.messages),imagesLeft:Math.max(0,imageLimit-counts.images),
    messageLimit,imageLimit,
});
const imagesEnabled=()=>{try{return process.env.NEXUS_IMAGE_GENERATION_ENABLED==="true"&&configuredImageCatalog().length>0;}catch{return false;}};

/** Both status and admission use the same transactional identity resolution.
 * An early-beta singleton serializes alias merging and quota increments. All
 * paid work happens OUTSIDE the transaction. */
export class EntitlementRepository {
    constructor(private readonly database:()=>Promise<PrismaClient>=async()=> (await import("../../prisma")).prisma) {}
    async status(identity:UsageIdentity,now=new Date()):Promise<Allowance> {
        const prisma=await this.database();
        return prisma.$transaction(tx=>this.check(tx,identity,now),{maxWait:4000,timeout:8000});
    }
    async check(tx:Prisma.TransactionClient,identity:UsageIdentity,now:Date,work?:UsageWork):Promise<Allowance> {
        // Lock order: entitlement lock, paid row, trial groups, network, admission buckets, leases.
        await tx.$queryRaw`INSERT INTO "EntitlementLock" ("id") VALUES ('trial') ON CONFLICT ("id") DO UPDATE SET "id"=EXCLUDED."id" RETURNING "id"`;
        const base={authenticated:identity.authenticated,networkVerified:Boolean(identity.network),
            imagesEnabled:imagesEnabled(),billingEnabled:checkoutEnabled(),billingManagementEnabled:billingConfigured()};
        const messages=work&&work.images===0?1:0,images=work?.images??0;
        if(identity.userId) {
            const [paid]=await tx.$queryRaw<Paid[]>`SELECT "messages","images","periodEnd","periodStart","cancelAtEnd" FROM "ProSubscription" WHERE "userId"=${identity.userId} FOR UPDATE`;
            if(paid?.periodStart&&paid.periodEnd&&paid.periodStart<=now&&paid.periodEnd>now) {
                const next={messages:paid.messages+messages,images:paid.images+images};
                if(work&&(next.messages>PRO_MESSAGES||next.images>PRO_IMAGES))
                    throw new AdmissionError(429,"Your Nexus Pro monthly allowance is exhausted. It renews with your next paid billing cycle.","pro_limit");
                if(work)await tx.$queryRaw`UPDATE "ProSubscription" SET "messages"=${next.messages},"images"=${next.images} WHERE "userId"=${identity.userId} RETURNING "userId"`;
                return {...base,plan:"pro",...limits(next,PRO_MESSAGES,PRO_IMAGES),periodEnd:paid.periodEnd.toISOString(),cancelAtEnd:paid.cancelAtEnd};
            }
        }
        // Fail closed in production when the reverse proxy has not supplied a verified IP.
        // Never accept a client-selected forwarding header or browser-provided quota.
        if(!identity.network&&process.env.NODE_ENV==="production") {
            if(work)throw new AdmissionError(503,"Free access requires verified network information. Please try again later.","network_unverified");
            return {...base,plan:"free",...limits({messages:FREE_MESSAGES,images:FREE_IMAGES},FREE_MESSAGES,FREE_IMAGES)};
        }
        const keys=[...new Set([identity.subject,identity.device,identity.signal].filter((v):v is string=>!!v))].sort();
        const grants:Grant[]=[];
        for(const key of keys) {
            const [row]=await tx.$queryRaw<Grant[]>`SELECT g."id",g."messages",g."images" FROM "TrialAlias" a JOIN "TrialGrant" g ON a."grantId"=g."id" WHERE a."key"=${key}`;
            if(row&&!grants.some(g=>g.id===row.id))grants.push(row);
        }
        const id=grants[0]?.id??randomUUID();
        let counts:Counts={messages:Math.min(FREE_MESSAGES,grants.reduce((n,g)=>n+g.messages,0)),images:Math.min(FREE_IMAGES,grants.reduce((n,g)=>n+g.images,0))};
        // Import pre-V2 successful message history ONCE when the account alias is first seen.
        if(identity.userId) {
            const a=await tx.$queryRaw<Array<{key:string}>>`SELECT "key" FROM "TrialAlias" WHERE "key"=${identity.subject}`;
            if(!a.length) {
                const [legacy]=await tx.$queryRaw<Array<{successfulMessages:number}>>`SELECT "successfulMessages" FROM "UserUsage" WHERE "userId"=${identity.userId}`;
                counts.messages=Math.min(FREE_MESSAGES,counts.messages+Math.max(0,legacy?.successfulMessages??0));
            }
        }
        // A status check from an unknown guest must not create unlimited zero-use rows.
        if(!work&&!identity.authenticated&&!grants.length) {
            const net=await this.networkCounts(tx,identity.network);
            return {...base,plan:"free",...limits(net,FREE_MESSAGES,FREE_IMAGES)};
        }
        if(!grants.length) {
            await tx.$queryRaw`INSERT INTO "TrialGrant" ("id","messages","images") VALUES (${id},0,0) RETURNING "id"`;
        }
        for(const grant of grants.slice(1)) {
            await tx.$queryRaw`UPDATE "TrialAlias" SET "grantId"=${id} WHERE "grantId"=${grant.id} RETURNING "key"`;
            await tx.$queryRaw`INSERT INTO "TrialNetworkGrant" ("networkKey","grantId") SELECT "networkKey",${id} FROM "TrialNetworkGrant" WHERE "grantId"=${grant.id} ON CONFLICT DO NOTHING RETURNING "networkKey"`;
            await tx.$queryRaw`DELETE FROM "TrialGrant" WHERE "id"=${grant.id} RETURNING "id"`;
        }
        for(const key of keys)await tx.$queryRaw`INSERT INTO "TrialAlias" ("key","grantId") VALUES (${key},${id}) ON CONFLICT ("key") DO NOTHING RETURNING "key"`;
        // Merge the counters before calculating network totals. A network stores
        // links to grants, not duplicate consumption. Moving to another network
        // cannot restore allowance on any formerly linked network.
        await tx.$queryRaw`UPDATE "TrialGrant" SET "messages"=${counts.messages},"images"=${counts.images} WHERE "id"=${id} RETURNING "id"`;
        if(identity.network)await tx.$queryRaw`INSERT INTO "TrialNetworkGrant" ("networkKey","grantId") VALUES (${identity.network},${id}) ON CONFLICT DO NOTHING RETURNING "networkKey"`;
        const net=await this.networkCounts(tx,identity.network);
        // Shared-network ceiling is an aggregate anti-abuse guard, not an account ID.
        // When the cookie is lost, the secondary alias recovers the persistent grant;
        // the network ceiling still applies even if the user agent changes.
        const next={messages:counts.messages+messages,images:counts.images+images};
        const nextNet={messages:net.messages+messages,images:net.images+images};
        if(work&&((messages>0&&(next.messages>FREE_MESSAGES||nextNet.messages>FREE_MESSAGES))||
            (images>0&&(next.images>FREE_IMAGES||nextNet.images>FREE_IMAGES))))
            throw new AdmissionError(402,messages>0?"Your free message allowance has ended. Upgrade to Nexus Pro.":"Your free image allowance has ended. Upgrade to Nexus Pro.","upgrade_required");
        await tx.$queryRaw`UPDATE "TrialGrant" SET "messages"=${next.messages},"images"=${next.images} WHERE "id"=${id} RETURNING "id"`;

        return {...base,plan:"free",...limits({messages:Math.max(next.messages,nextNet.messages),images:Math.max(next.images,nextNet.images)},FREE_MESSAGES,FREE_IMAGES)};
    }
    private async networkCounts(tx:Prisma.TransactionClient,network?:string):Promise<Counts> {
        if(!network)return {messages:0,images:0};
        const [totals]=await tx.$queryRaw<Counts[]>`SELECT LEAST(COALESCE(SUM(g."messages"),0),${FREE_MESSAGES})::int AS "messages",
            LEAST(COALESCE(SUM(g."images"),0),${FREE_IMAGES})::int AS "images"
            FROM "TrialNetworkGrant" n JOIN "TrialGrant" g ON n."grantId"=g."id" WHERE n."networkKey"=${network}`;
        return totals;
    }
}
export const entitlements=new EntitlementRepository();

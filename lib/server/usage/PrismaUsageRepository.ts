import type { PrismaClient } from "@prisma/client";
import { AdmissionError, type UsageIdentity, type UsageLimit, type UsageWork } from "./UsagePolicy";
import type { UsageRepository } from "./UsageService";

export class PrismaUsageRepository implements UsageRepository {
    constructor(private readonly database:()=>Promise<PrismaClient>=async()=> (await import("../../prisma")).prisma) {}
    async reserve(id: string, identity: UsageIdentity, limits: UsageLimit[], work: UsageWork, now: Date): Promise<void> {
        const prisma=await this.database();
        await prisma.$transaction(async tx => {
            // Sorted lock order prevents deadlocks across instance-level requests.
            // All counters and the active lease commit or roll back together.
            for (const limit of limits) {
                const rows = await tx.$queryRaw<Array<{id:string}>>`
                    INSERT INTO "UsageBucket" ("id","requests","tokenUnits","images","expiresAt")
                    VALUES (${limit.id},1,${work.tokenUnits},${work.images},${limit.expiresAt})
                    ON CONFLICT ("id") DO UPDATE SET
                      "requests" = "UsageBucket"."requests" + 1,
                      "tokenUnits" = "UsageBucket"."tokenUnits" + ${work.tokenUnits},
                      "images" = "UsageBucket"."images" + ${work.images}
                    WHERE "UsageBucket"."requests" < ${limit.requests}
                      AND "UsageBucket"."tokenUnits" <= ${limit.tokenUnits - work.tokenUnits}
                      AND "UsageBucket"."images" <= ${limit.images - work.images}
                    RETURNING "id"`;
                if (!rows.length) throw new AdmissionError(429,"Usage limit reached. Try again later.");
            }
            const [active, activeSubject] = await Promise.all([
                tx.usageLease.count({where:{expiresAt:{gt:now}}}),
                tx.usageLease.count({where:{subject:identity.subject,expiresAt:{gt:now}}}),
            ]);
            if (active >= 40 || activeSubject >= (identity.authenticated ? 3 : 1)) {
                throw new AdmissionError(429,"Too many active requests. Try again shortly.");
            }
            await tx.usageLease.create({data:{id,subject:identity.subject,expiresAt:new Date(now.getTime()+300000)}});
        },{maxWait:4000,timeout:8000});
    }
    async release(id: string): Promise<void> {
        const prisma=await this.database();
        await prisma.usageLease.deleteMany({where:{id}});
    }
}

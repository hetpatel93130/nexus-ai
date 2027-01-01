import { randomUUID } from "node:crypto";
import { AdmissionError, usageLimits, type UsageIdentity, type UsageLimit, type UsageWork } from "./UsagePolicy";

export interface UsageRepository {
    reserve(id: string, identity: UsageIdentity, limits: UsageLimit[], work: UsageWork, now: Date): Promise<void>;
    release(id: string): Promise<void>;
}

export class UsageService {
    constructor(private readonly repository: UsageRepository) {}
    async admit(identity: UsageIdentity, work: UsageWork, now = new Date()) {
        if(!Number.isSafeInteger(work.tokenUnits)||work.tokenUnits<1||!Number.isSafeInteger(work.images)||work.images<0||work.images>1)
            throw new AdmissionError(400,"Invalid usage estimate.");
        const limits = usageLimits(identity, work, now);
        if (limits.some(limit=>limit.requests<1 || limit.tokenUnits<work.tokenUnits || limit.images<work.images))
            throw new AdmissionError(429,"Usage limit reached. Try again later.");
        const id = randomUUID();
        await this.repository.reserve(id,identity,limits,work,now);
        const repository = this.repository;
        let released = false;
        return {
            id,
            async release() {
                if (released) return;
                released = true;
                // A failed release is recovered automatically by the expiring lease.
                try { await repository.release(id); } catch {}
            },
        };
    }
}

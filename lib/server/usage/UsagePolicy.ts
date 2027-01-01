import { configuredImageCatalog } from "../../ai/image/ImageCatalog";
export interface UsageIdentity {
    subject: string;
    authenticated: boolean;
    network?: string;
    cookie?: string;
    userId?: string;
}

export interface UsageWork {
    tokenUnits: number;
    images: number;
}

export interface UsageLimit {
    id: string;
    requests: number;
    tokenUnits: number;
    images: number;
    expiresAt: Date;
}

export class AdmissionError extends Error {
    constructor(readonly status: number, message: string) { super(message); }
}

function readLimit(name: string, fallback: number): number {
    const raw = process.env[name];
    if (raw === undefined || raw === "") return fallback;
    const parsed = Number(raw);
    if (!Number.isSafeInteger(parsed) || parsed < 0 || parsed > 1_000_000_000) {
        throw new AdmissionError(503, "Usage limits are not configured correctly.");
    }
    return parsed;
}

export function estimateWork(messageCharacters: number, attachmentCount = 0, image = false): UsageWork {
    // Admission units deliberately reserve the input/output allowance for a bounded
    // three-model, two-attempt execution. This is NOT a price quote or exact tokenizer.
    const perAttempt = Math.ceil(messageCharacters / 2) + 8192 + 6000 +
        (attachmentCount ? 12000 : 0) + attachmentCount * 2048 + 2048;
    return { tokenUnits: Math.max(1, perAttempt * 6 + 8192), images: image ? 1 : 0 };
}

export function usageLimits(identity: UsageIdentity, work: UsageWork, now = new Date()): UsageLimit[] {
    if (work.images && !identity.authenticated) throw new AdmissionError(401, "Sign in to generate images.");
    if (work.images && process.env.NEXUS_IMAGE_GENERATION_ENABLED !== "true") {
        throw new AdmissionError(403, "Image generation is not enabled yet.");
    }
    if(work.images) {
        try {if(!configuredImageCatalog().length)throw new Error("No image provider");}
        catch {throw new AdmissionError(503,"Reviewed image generation configuration is unavailable.");}
    }
    const today = now.toISOString().slice(0, 10);
    const dayEnd = new Date(new Date(today + "T00:00:00.000Z").getTime() + 86400000);
    const minute = Math.floor(now.getTime() / 60000);
    const minuteEnd = new Date((minute + 1) * 60000);
    const daily = (scope: string, requests: number, tokenUnits: number, images: number): UsageLimit =>
        ({ id: `day:${today}:${scope}`, requests, tokenUnits, images, expiresAt: dayEnd });
    const limits = [
        daily("global", readLimit("NEXUS_GLOBAL_DAILY_REQUESTS", 1000),
            readLimit("NEXUS_GLOBAL_DAILY_TOKEN_UNITS", 100_000_000), readLimit("NEXUS_GLOBAL_DAILY_IMAGES", 20)),
        daily(identity.subject, identity.authenticated ? readLimit("NEXUS_ACCOUNT_DAILY_REQUESTS", 50) : readLimit("NEXUS_GUEST_DAILY_REQUESTS", 5),
            identity.authenticated ? readLimit("NEXUS_ACCOUNT_DAILY_TOKEN_UNITS", 5_000_000) : readLimit("NEXUS_GUEST_DAILY_TOKEN_UNITS", 600_000),
            identity.authenticated ? readLimit("NEXUS_ACCOUNT_DAILY_IMAGES", 2) : 0),
        { id: `minute:${minute}:${identity.subject}`, requests: readLimit("NEXUS_REQUESTS_PER_MINUTE", 6),
            tokenUnits: 1_000_000_000, images: 20, expiresAt: minuteEnd },
    ];
    if (!identity.authenticated) {
        limits.push(daily("guest-pool", readLimit("NEXUS_GUEST_POOL_DAILY_REQUESTS", 150),
            readLimit("NEXUS_GUEST_POOL_DAILY_TOKEN_UNITS", 15_000_000), 0));
        if (identity.network) limits.push(daily(`network:${identity.network}`,
            readLimit("NEXUS_NETWORK_DAILY_GUEST_REQUESTS", 30), 3_000_000, 0));
    }
    return limits.sort((a,b)=>a.id.localeCompare(b.id));
}

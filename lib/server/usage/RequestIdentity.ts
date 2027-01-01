import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import { AdmissionError, type UsageIdentity } from "./UsagePolicy";

const COOKIE = "nexus_guest";
function hmac(secret: string, value: string) {
    return createHmac("sha256", secret).update(value).digest("hex");
}
export function resolveGuestIdentity(request: Request, secret: string): UsageIdentity {
    if (!secret) throw new AdmissionError(503, "Guest access is not configured.");
    const token = request.headers.get("cookie")?.split(";").map(x=>x.trim())
        .find(x=>x.startsWith(COOKIE + "="))?.slice(COOKIE.length + 1);
    let id = "";
    if (token && /^[0-9a-f-]{36}\.[0-9a-f]{64}$/i.test(token)) {
        const [candidate, signature] = token.split(".");
        if (timingSafeEqual(Buffer.from(signature,"hex"), Buffer.from(hmac(secret,"guest:"+candidate),"hex"))) id = candidate;
    }
    const fresh = !id;
    if (fresh) id = randomUUID();
    const signed = id + "." + hmac(secret,"guest:"+id);
    // Only trust a deployment-configured header overwritten by the reverse proxy.
    // No raw IP, hardware fingerprint, or arbitrary client forwarding header is stored.
    const trustedHeader = process.env.NEXUS_TRUSTED_IP_HEADER;
    const ip = trustedHeader ? request.headers.get(trustedHeader)?.trim() : undefined;
    return {
        subject:"guest:"+hmac(secret,"subject:"+id), authenticated:false,
        network: ip && isIP(ip) ? hmac(secret,"network:"+ip) : undefined,
        cookie: fresh ? `${COOKIE}=${signed}; Path=/; Max-Age=2592000; HttpOnly; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}` : undefined,
    };
}

export async function resolveRequestIdentity(request: Request): Promise<UsageIdentity> {
    const { getCurrentSession } = await import("../auth");
    const session = await getCurrentSession();
    const secret = process.env.NEXTAUTH_SECRET ?? "";
    if (!session?.user?.email) return resolveGuestIdentity(request, secret);
    if (!secret) throw new AdmissionError(503, "Account access is not configured.");
    const { prisma } = await import("../../prisma");
    const user = await prisma.user.upsert({
        where:{email:session.user.email},
        create:{email:session.user.email,name:session.user.name,image:session.user.image},
        update:{},
        select:{id:true},
    });
    return { subject:"account:"+hmac(secret,"account:"+user.id), authenticated:true, userId:user.id };
}

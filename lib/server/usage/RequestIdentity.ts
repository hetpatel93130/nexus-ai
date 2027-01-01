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
    // Only trust a deployment-configured header overwritten by the reverse proxy.
    // No raw IP, hardware fingerprint, or arbitrary client forwarding header is stored.
    const trustedHeader = process.env.NEXUS_TRUSTED_IP_HEADER || (process.env.VERCEL === "1" ? "x-forwarded-for" : undefined);
    const ip = trustedHeader ? request.headers.get(trustedHeader)?.trim() : undefined;
    const network=ip&&isIP(ip)?hmac(secret,"network:"+canonicalNetwork(ip)):undefined;
    // A coarse UA bucket helps recover a lost cookie. It is not a hardware fingerprint.
    const ua=(request.headers.get("user-agent")??"").slice(0,512).toLowerCase().replace(/\d+(?:\.\d+)*/g,"#");
    const signal=network&&ua?"signal:"+hmac(secret,network+":"+ua):undefined;
    if(fresh) {
        // A secret-derived UUID makes repeated cookie loss on the same network/UA
        // recover the same device alias without creating unbounded duplicate rows.
        const d=signal?hmac(secret,"device:"+signal).slice(0,32):undefined;
        id=d?`${d.slice(0,8)}-${d.slice(8,12)}-${d.slice(12,16)}-${d.slice(16,20)}-${d.slice(20)}`:randomUUID();
    }
    const signed=id+"."+hmac(secret,"guest:"+id);
    const subject="guest:"+hmac(secret,"subject:"+id);
    return {
        subject, device:subject, authenticated:false, network,signal,
        cookie: fresh ? `${COOKIE}=${signed}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}` : undefined,
    };
}

function canonicalNetwork(ip:string) {
    if(isIP(ip)!==6)return ip;
    const canonical=new URL("http://["+ip+"]/").hostname.slice(1,-1);
    const [left,right]=canonical.split("::");
    const parts=right===undefined?left.split(":"):[...left.split(":").filter(Boolean),...Array(8-left.split(":").filter(Boolean).length-right.split(":").filter(Boolean).length).fill("0"),...right.split(":").filter(Boolean)];
    const nums=parts.map(p=>parseInt(p,16));
    if(nums.slice(0,5).every(n=>n===0)&&nums[5]===65535)return [nums[6]>>8,nums[6]&255,nums[7]>>8,nums[7]&255].join(".");
    return nums.slice(0,4).map(n=>n.toString(16)).join(":")+"/64";
}
export async function resolveRequestIdentity(request: Request): Promise<UsageIdentity> {
    const { getCurrentSession } = await import("../auth");
    const session = await getCurrentSession();
    const secret = process.env.NEXUS_IDENTITY_SECRET || process.env.NEXTAUTH_SECRET || "";
    const guest=resolveGuestIdentity(request,secret);
    if (!session?.user?.email) return guest;
    if (!secret) throw new AdmissionError(503, "Account access is not configured.");
    const { prisma } = await import("../../prisma");
    const user = await prisma.user.upsert({
        where:{email:session.user.email},
        create:{email:session.user.email,name:session.user.name,image:session.user.image},
        update:{},
        select:{id:true},
    });
    return { ...guest, subject:"account:"+hmac(secret,"account:"+user.id), authenticated:true, userId:user.id };
}

"use client";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useAllowance } from "@/hooks/useAllowance";
import { ImageIcon,MessageCircle,ArrowUpRight } from "lucide-react";
export default function UsageStrip() {
    return <UsageStripContent {...useAllowance()}/>;
}
export function UsageStripContent({allowance,error,refresh}:ReturnType<typeof useAllowance>) {
    return <div className="nx-usage">
        <div className="nx-usage-counts" aria-live="polite">{allowance?<><span className="nx-usage-plan" data-pro={allowance.plan==="pro"}>{allowance.plan==="pro"?"Pro":"Free"}</span><span title="Messages remaining" className="nx-usage-count" data-empty={allowance.messagesLeft===0}><MessageCircle size={14} strokeWidth={1.7}/><strong>{allowance.messagesLeft}/{allowance.messageLimit}</strong> messages left</span><span className="nx-usage-count" data-empty={allowance.imagesLeft===0} title={allowance.imagesEnabled?"Images remaining":"Image generation not enabled yet"}><ImageIcon size={14} strokeWidth={1.7}/><strong>{allowance.imagesLeft}/{allowance.imageLimit}</strong> images left</span>{!allowance.imagesEnabled&&<span className="nx-images-paused">Images coming soon</span>}</>:error?<button type="button" className="nx-link" onClick={()=>void refresh()}>Usage unavailable · retry</button>:<span>Checking allowance…</span>}</div>
        <div className="nx-usage-actions">{allowance&&!allowance.authenticated&&<button type="button" className="nx-usage-signin" onClick={()=>void signIn("google",{callbackUrl:"/chat"})}>Sign in</button>}<Link href="/pro" className="nx-usage-pro">{allowance?.plan==="pro"?"Manage Pro":"Get Pro · ₹300/mo"}<ArrowUpRight size={13} strokeWidth={1.7}/></Link></div>
    </div>;
}

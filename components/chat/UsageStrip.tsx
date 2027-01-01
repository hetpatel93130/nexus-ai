"use client";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useAllowance } from "@/hooks/useAllowance";
import { ImageIcon, MessageCircle, Sparkles } from "lucide-react";

export default function UsageStrip() {
    const {allowance,error,refresh}=useAllowance();
    return <div className="relative mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl border border-white/10 bg-[#101625] px-3 py-2 text-xs text-zinc-300">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1" aria-live="polite">
            {allowance ? <>
                <span className="font-semibold text-white">{allowance.plan==="pro"?"Nexus Pro":"Free"}</span>
                <span className="inline-flex items-center gap-1.5"><MessageCircle size={13}/><strong className={allowance.messagesLeft===0?"text-amber-300":"text-white"}>{allowance.messagesLeft}/{allowance.messageLimit}</strong> messages</span>
                <span className="inline-flex items-center gap-1.5"><ImageIcon size={13}/><strong className={allowance.imagesLeft===0?"text-amber-300":"text-white"}>{allowance.imagesLeft}/{allowance.imageLimit}</strong> images</span>
                {!allowance.imagesEnabled&&<span className="text-zinc-400">Images coming soon</span>}
            </> : error ? <button className="underline" onClick={()=>void refresh()}>Usage unavailable · retry</button>:<span>Checking allowance…</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
            {allowance&&!allowance.authenticated&&<button onClick={()=>void signIn("google",{callbackUrl:"/chat"})} className="rounded-lg border border-white/15 px-2.5 py-1.5 text-white hover:bg-white/10">Sign in</button>}
            <Link href="/pro" className="inline-flex items-center gap-1 rounded-lg bg-cyan-300 px-2.5 py-1.5 font-semibold text-[#07111b] hover:bg-cyan-200"><Sparkles size={13}/>{allowance?.plan==="pro"?"Manage Pro":"Get Pro · ₹300/mo"}</Link>
        </div>
    </div>;
}

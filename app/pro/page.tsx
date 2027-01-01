"use client";
import Link from "next/link";
import { signIn,useSession } from "next-auth/react";
import { useState } from "react";
import { Check,ArrowLeft,ShieldCheck,Sparkles } from "lucide-react";
import { useAllowance } from "@/hooks/useAllowance";
import { FREE_MESSAGES,FREE_IMAGES,PRO_MESSAGES,PRO_IMAGES,PRO_PRICE_INR } from "@/lib/server/usage/EntitlementPolicy";

export default function ProPage() {
    const {allowance,error,refresh}=useAllowance();
    const {status}=useSession();
    const [busy,setBusy]=useState(false);
    const [notice,setNotice]=useState("");
    async function checkout() {
        if(status!=="authenticated"){void signIn("google",{callbackUrl:"/pro"});return;}
        setBusy(true);setNotice("");
        try {
            const res=await fetch("/api/billing/checkout",{method:"POST",credentials:"same-origin"});
            if(!res.ok)throw new Error(await res.text());
            const {url}=await res.json();
            window.location.assign(url);
        } catch(err){setNotice(err instanceof Error?err.message:"Checkout unavailable.");setBusy(false);}
    }
    async function cancel() {
        setBusy(true);setNotice("");
        try {
            const res=await fetch("/api/billing/cancel",{method:"POST",credentials:"same-origin"});
            if(!res.ok)throw new Error(await res.text());
            setNotice("Renewal cancelled. Your paid allowance remains available until the end of the current billing cycle.");
            await refresh();
        } catch(err){setNotice(err instanceof Error?err.message:"Cancellation unavailable.");}
        finally{setBusy(false);}
    }
    const active=allowance?.plan==="pro";
    return <main className="relative mx-auto min-h-dvh max-w-5xl px-5 py-10 sm:py-16">
        <Link href="/chat" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><ArrowLeft size={16}/> Back to Nexus</Link>
        <div className="mx-auto mt-12 max-w-2xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10"><Sparkles size={24} className="text-cyan-300"/></div>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">{active?"Your Nexus Pro":"Upgrade to Nexus Pro"}</h1>
            <p className="mt-3 text-zinc-400">One intelligent AI workspace, more room to create and explore.</p>
        </div>
        {allowance&&<div className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-4 rounded-2xl border border-white/10 bg-[#101625] p-4 text-sm" aria-live="polite">
            <span>{allowance.plan==="pro"?"This billing cycle":"Your lifetime free allowance"}:</span>
            <span><strong>{allowance.messagesLeft}</strong> messages left</span><span><strong>{allowance.imagesLeft}</strong> images left</span>
        </div>}
        {error&&<p className="mt-8 text-center text-amber-300">Usage unavailable. <button onClick={()=>void refresh()} className="underline">Retry</button></p>}
        <div className="mx-auto mt-8 grid max-w-3xl gap-4 md:grid-cols-2">
            <section className="rounded-3xl border border-white/10 bg-[#0c111e] p-6 sm:p-8">
                <h2 className="text-lg font-semibold">Free</h2>
                <div className="mt-4 text-4xl font-semibold">₹0</div>
                <p className="mt-2 text-sm text-zinc-400">One-time starter allowance</p>
                <ul className="mt-7 space-y-3 text-sm text-zinc-300">
                    <li className="flex gap-2"><Check size={17} className="text-cyan-300"/> {FREE_MESSAGES} messages total</li>
                    <li className="flex gap-2"><Check size={17} className="text-cyan-300"/> {FREE_IMAGES} images total</li>
                    <li className="flex gap-2"><Check size={17} className="text-cyan-300"/> Intelligent model routing</li>
                </ul>
                <Link href="/chat" className="mt-8 block rounded-xl border border-white/15 py-3 text-center text-sm font-medium hover:bg-white/10">Continue to chat</Link>
            </section>
            <section className="rounded-3xl border border-cyan-300/35 bg-[#111c2d] p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-cyan-200">Nexus Pro</h2>
                <div className="mt-4 flex items-baseline gap-2"><span className="text-4xl font-semibold">₹{PRO_PRICE_INR}</span><span className="text-zinc-400">/ month</span></div>
                <p className="mt-2 text-sm text-zinc-400">Monthly billing · cancel renewal anytime</p>
                <ul className="mt-7 space-y-3 text-sm text-zinc-200">
                    <li className="flex gap-2"><Check size={17} className="text-cyan-300"/> {PRO_MESSAGES} messages per paid month</li>
                    <li className="flex gap-2"><Check size={17} className="text-cyan-300"/> {PRO_IMAGES} images per paid month</li>
                    <li className="flex gap-2"><Check size={17} className="text-cyan-300"/> GPT, Claude, Gemini and more</li>
                </ul>
                {active ? <button disabled={busy||allowance.cancelAtEnd||!allowance.billingManagementEnabled} onClick={()=>void cancel()} className="mt-8 w-full rounded-xl border border-white/20 px-4 py-3 text-sm disabled:opacity-50">{allowance.cancelAtEnd?"Renewal cancelled":busy?"Working…":"Cancel renewal"}</button>
                : <button disabled={busy||status==="loading"||(status==="authenticated"&&!allowance?.billingEnabled)} onClick={()=>void checkout()} className="mt-8 w-full rounded-xl bg-cyan-300 px-4 py-3 text-sm font-semibold text-[#04121a] hover:bg-cyan-200 disabled:opacity-50">{busy?"Opening secure checkout…":status!=="authenticated"?"Sign in with Google":allowance?.billingEnabled?"Subscribe for ₹300":"Checkout coming soon"}</button>}
                {active&&allowance.periodEnd&&<p className="mt-3 text-center text-xs text-zinc-400">Current period ends {new Date(allowance.periodEnd).toLocaleDateString("en-IN")}</p>}
            </section>
        </div>
        {notice&&<p role="status" className="mx-auto mt-5 max-w-2xl rounded-xl border border-white/10 bg-[#151e2c] p-3 text-center text-sm">{notice}</p>}
        <p className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 text-center text-xs text-zinc-400"><ShieldCheck size={17} className="shrink-0"/> Secure checkout through Razorpay. Free allowances are shared across guest and sign-in; shared networks may share the free cap.</p>
        {allowance&&!allowance.imagesEnabled&&<p className="mt-3 text-center text-xs text-zinc-400">Image generation is not available yet. Checkout should only be enabled after the full paid features are ready.</p>}
    </main>;
}

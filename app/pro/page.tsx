"use client";
import SpectrumDialog from "@/components/spectrum/Dialog";
import LegalLinks from "@/components/help/LegalLinks";
import Link from "next/link";
import { signIn,useSession } from "next-auth/react";
import { useState } from "react";
import { Atmosphere,Brand,BrandMark } from "@/components/spectrum/Brand";
import { Check,ArrowLeft,ShieldCheck } from "lucide-react";
import { useAllowance } from "@/hooks/useAllowance";
import { FREE_MESSAGES,FREE_IMAGES,PRO_MESSAGES,PRO_IMAGES,PRO_PRICE_INR } from "@/lib/server/usage/EntitlementPolicy";

export default function ProPage() {
    const {allowance,error,refresh}=useAllowance();
    const {status}=useSession();
    const [busy,setBusy]=useState(false);
    const [notice,setNotice]=useState("");
    const [confirming,setConfirming]=useState(false);
    async function checkout() {
        if(status!=="authenticated"){void signIn("google",{callbackUrl:"/pro"});return;}
        setBusy(true);setNotice("");
        try {
            const res=await fetch("/api/billing/checkout",{method:"POST",credentials:"same-origin"});
            if(!res.ok){const body=await res.json().catch(()=>null);throw new Error(typeof body?.error==="string"?body.error:typeof body?.message==="string"?body.message:`Secure checkout unavailable (${res.status}). Please retry.`);}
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
    return <main className="nx-pro-page">
        <Atmosphere variant="pro"/>
        <header className="nx-public-nav nx-container"><Brand/><Link href="/chat" className="nx-link"><ArrowLeft size={16}/> Back to workspace</Link></header>
        <section className="nx-pro-intro"><div className="nx-pro-emblem"><BrandMark luminous/></div><h1>{active?"Your Nexus Pro":"Make more possible."}</h1><p>One intelligent workspace. More room to create, learn and explore.</p></section>
        {allowance&&<div className="nx-pro-allowance" aria-live="polite"><span>{allowance.plan==="pro"?"This billing cycle":"Your lifetime free allowance"}</span><span><strong>{allowance.messagesLeft}</strong> messages left</span><span><strong>{allowance.imagesLeft}</strong> images left</span></div>}
        {error&&<p className="nx-pro-notice">Usage unavailable. <button onClick={()=>void refresh()} className="nx-link">Retry</button></p>}
        <div className="nx-pro-grid">
            <section className="nx-plan-card"><h2>Free</h2><div className="nx-price">₹0</div><p>One-time starter allowance</p><ul><li><Check size={17}/> {FREE_MESSAGES} messages total</li><li><Check size={17}/> {FREE_IMAGES} images total</li><li><Check size={17}/> Intelligent model routing</li></ul><Link href="/chat" className="nx-button nx-button--secondary">Continue to chat</Link></section>
            <section className="nx-plan-card nx-plan-card--pro"><h2><BrandMark/> Nexus Pro</h2><div className="nx-price">₹{PRO_PRICE_INR}<small>/ month</small></div><p>Monthly billing · cancel renewal anytime</p><ul><li><Check size={17}/> {PRO_MESSAGES} messages per paid month</li><li><Check size={17}/> {PRO_IMAGES} images per paid month</li><li><Check size={17}/> GPT, Claude, Gemini and more</li></ul>
            {active?<button disabled={busy||allowance.cancelAtEnd||!allowance.billingManagementEnabled} onClick={()=>setConfirming(true)} className="nx-button nx-button--secondary">{allowance.cancelAtEnd?"Renewal cancelled":busy?"Working…":"Cancel renewal"}</button>:<button disabled={busy||status==="loading"||(status==="authenticated"&&!!allowance&&!allowance.billingEnabled)} onClick={()=>void checkout()} className="nx-button nx-button--primary">{busy?"Opening secure checkout…":status==="loading"?"Checking account…":status!=="authenticated"?"Sign in with Google":allowance?.billingEnabled?"Subscribe for ₹300":allowance?"Checkout currently unavailable":"Check availability & subscribe"}</button>}
            {active&&allowance.periodEnd&&<p className="nx-plan-period">Current period ends {new Date(allowance.periodEnd).toLocaleDateString("en-IN")}</p>}
            </section>
        </div>
        {notice&&<p role="status" className="nx-pro-notice">{notice}</p>}
        <p className="nx-pro-footnote"><ShieldCheck size={18}/> <span>Secure checkout through Razorpay. Free allowances are shared across guest and sign-in; shared networks may share the free cap.</span></p>
        {allowance&&!allowance.imagesEnabled&&<p className="nx-pro-footnote">Image generation is currently unavailable.</p>}
        {active&&!allowance.billingManagementEnabled&&!allowance.cancelAtEnd&&<p className="nx-pro-notice">Online cancellation unavailable. <Link href="/legal#billing">Contact billing support</Link></p>}
        <LegalLinks/>
        {confirming&&<SpectrumDialog title="Cancel renewal?" onClose={()=>setConfirming(false)}>
            <p className="nx-dialog-note">Your Pro access continues until the end of this billing period. You will not be charged for the next period.</p>
            <div className="nx-dialog-buttons">
                <button className="nx-button nx-button--secondary" onClick={()=>setConfirming(false)}>Keep Pro</button>
                <button className="nx-button nx-button--danger" onClick={()=>{setConfirming(false);void cancel();}}>Cancel renewal</button>
            </div>
        </SpectrumDialog>}
    </main>;
}

import LegalLinks from "../help/LegalLinks";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, BookOpen, Code2, Compass, Lightbulb, ShieldCheck } from "lucide-react";
import { Atmosphere, Brand } from "./Brand";
import PrismExperience from "./PrismExperience";
import { examples } from "./examples";
import { FREE_MESSAGES, FREE_IMAGES, PRO_PRICE_INR } from "@/lib/server/usage/EntitlementPolicy";

const icons = {research:Compass,learn:BookOpen,build:Code2,create:Lightbulb};

export default function SpectrumLanding() {
    return <main className="nx-landing">
        <a className="nx-skip" href="#main-content">Skip to content</a>
        <header className="nx-public-nav nx-container">
            <Brand/>
            <nav aria-label="Main navigation" className="nx-public-links">
                <a href="#capabilities">Explore</a><Link href="/pro">Pricing</Link>
            </nav>
            <Link href="/chat" className="nx-button nx-button--primary nx-nav-action">Open Nexus <ArrowUpRight size={16}/></Link>
        </header>
        <section id="main-content" className="nx-landing-hero nx-chroma-hero">
            <Atmosphere variant="landing"/>
            <div className="nx-container nx-chroma-hero-content">
                <div className="nx-hero-copy">
                    <h1>One question. <span>Many minds.</span></h1>
                    <p>Nexus connects your question with the right AI for the task. Just ask — Nexus handles the switching.</p>
                    <div className="nx-hero-actions">
                        <Link href="/chat" className="nx-button nx-button--primary nx-button--large">Start a conversation <ArrowRight size={18}/></Link>
                        <Link href="/pro" className="nx-link">Explore Nexus Pro <ArrowUpRight size={15}/></Link>
                    </div>
                    <p className="nx-hero-note">{FREE_MESSAGES} free messages. No subscription required to start.</p>
                </div>
                <PrismExperience/>
            </div>
        </section>
        <section id="capabilities" className="nx-container nx-capabilities">
            <div className="nx-section-intro"><h2>Follow your curiosity.</h2><p>From your first idea to your next breakthrough, let Nexus find the right approach.</p></div>
            <div className="nx-capability-grid">
                {examples.map(({id,title,description,color})=>{
                    const Icon=icons[id];
                    return <Link href={`/chat?example=${id}`} key={id} className="nx-capability"><span className={`nx-capability-icon nx-color--${color}`}><Icon size={24} strokeWidth={1.65}/></span><h3>{title}</h3><p>{description}</p><ArrowUpRight className="nx-capability-arrow" size={17}/></Link>;
                })}
            </div>
            <div className="nx-model-band">
                <div><h3>Different intelligence. One workspace.</h3><p>Automatic model routing balances suitability, reliability and cost using the available catalog.</p></div>
                <div className="nx-model-names"><span>GPT</span><span>Gemini</span><span>Claude</span><span>+ more</span></div>
            </div>
        </section>
        <section className="nx-container nx-plan-teaser">
            <div><ShieldCheck size={24} strokeWidth={1.5}/><h2>Start free. Go further with Pro.</h2><p>{FREE_MESSAGES} lifetime messages and {FREE_IMAGES} image credits. Image availability is subject to the current rollout.</p></div>
            <div><span className="nx-price">₹{PRO_PRICE_INR}<small>/ month</small></span><Link href="/pro" className="nx-button nx-button--secondary">See pricing <ArrowRight size={16}/></Link></div>
        </section>
        <footer className="nx-container nx-public-footer"><Brand/><span>Designed for human intelligence.</span><nav aria-label="Footer navigation"><Link href="/chat">Workspace</Link><Link href="/pro">Plans</Link></nav><LegalLinks/><small>© {new Date().getFullYear()} Nexus AI</small></footer>
    </main>;
}

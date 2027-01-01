import Link from "next/link";
import { ArrowUpRight, ArrowRight, Paperclip, ArrowUp, BookOpen, Code2, Compass, Lightbulb, Layers3, ShieldCheck } from "lucide-react";
import { Atmosphere, Brand, BrandMark } from "./Brand";
import { FREE_MESSAGES, FREE_IMAGES, PRO_PRICE_INR } from "@/lib/server/usage/EntitlementPolicy";

const capabilities = [
    {icon:Compass,title:"Explore a question",description:"Research an idea, compare options and find a clearer direction.",color:"ocean"},
    {icon:Code2,title:"Build something",description:"Work through code, debug a problem and shape an idea into a plan.",color:"lilac"},
    {icon:BookOpen,title:"Understand more",description:"Bring a document or a difficult topic into focus.",color:"mint"},
    {icon:Lightbulb,title:"Find your next idea",description:"Brainstorm, write and develop ideas from a simple conversation.",color:"peach"}
] as const;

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
        <section id="main-content" className="nx-landing-hero nx-container">
            <Atmosphere variant="landing"/>
            <div className="nx-hero-copy">
                <div className="nx-hero-emblem"><BrandMark/></div>
                <h1>Clarity begins<br/>with <span>a question.</span></h1>
                <p>One thoughtful workspace for the world's leading AI models. Nexus finds the right intelligence for what you need, so you can focus on what matters.</p>
                <div className="nx-hero-actions">
                    <Link href="/chat" className="nx-button nx-button--primary nx-button--large">Start a conversation <ArrowRight size={18}/></Link>
                    <Link href="/pro" className="nx-link">Explore Nexus Pro <ArrowUpRight size={15}/></Link>
                </div>
                <p className="nx-hero-note">{FREE_MESSAGES} free messages. No subscription required to start.</p>
            </div>
            <div className="nx-product-visual" aria-label="Preview of the Nexus workspace">
                <div className="nx-product-top"><Brand href="/chat"/><span>Automatic routing</span></div>
                <div className="nx-product-center">
                    <div className="nx-product-orb"><BrandMark/></div>
                    <h2>Make room for<br/>your curiosity.</h2>
                    <div className="nx-product-chips"><span><Compass size={15}/> Explore</span><span><Lightbulb size={15}/> Create</span><span><Code2 size={15}/> Build</span></div>
                </div>
                <Link href="/chat" className="nx-product-prompt"><Paperclip size={19} strokeWidth={1.65}/><span>Ask Nexus anything...</span><span className="nx-product-send"><ArrowUp size={18}/></span></Link>
                <div className="nx-product-caption">Workspace preview</div>
            </div>
        </section>
        <section id="capabilities" className="nx-container nx-capabilities">
            <div className="nx-section-intro"><h2>Different questions.<br/>One place to ask.</h2><p>Move between research, learning, creativity and technical work without having to choose a model every time.</p></div>
            <div className="nx-capability-grid">
                {capabilities.map(({icon:Icon,title,description,color})=><article key={title} className="nx-capability"><span className={`nx-capability-icon nx-color--${color}`}><Icon size={24} strokeWidth={1.65}/></span><h3>{title}</h3><p>{description}</p></article>)}
            </div>
        </section>
        <section className="nx-container nx-routing-section">
            <div className="nx-routing-visual" aria-hidden="true"><div className="nx-routing-center"><BrandMark/></div><span className="nx-routing-node nx-node-one">GPT</span><span className="nx-routing-node nx-node-two">Gemini</span><span className="nx-routing-node nx-node-three">Claude</span><span className="nx-routing-node nx-node-four">More models</span></div>
            <div className="nx-routing-copy"><Layers3 size={27} strokeWidth={1.5}/><h2>Intelligence,<br/>without the switching.</h2><p>Nexus automatically routes each request across its configured model catalog, balancing suitability, reliability and cost.</p><Link className="nx-link" href="/chat">Try the workspace <ArrowRight size={16}/></Link></div>
        </section>
        <section className="nx-container nx-plan-teaser">
            <div><ShieldCheck size={24} strokeWidth={1.5}/><h2>Start free. Go further with Pro.</h2><p>{FREE_MESSAGES} lifetime messages and {FREE_IMAGES} image credits. Image availability is subject to the current rollout.</p></div>
            <div><span className="nx-price">₹{PRO_PRICE_INR}<small>/ month</small></span><Link href="/pro" className="nx-button nx-button--secondary">See pricing <ArrowRight size={16}/></Link></div>
        </section>
        <footer className="nx-container nx-public-footer"><Brand/><span>Designed for human intelligence.</span><nav aria-label="Footer navigation"><Link href="/chat">Workspace</Link><Link href="/pro">Plans</Link></nav><small>© {new Date().getFullYear()} Nexus AI</small></footer>
    </main>;
}

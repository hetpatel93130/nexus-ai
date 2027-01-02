"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Compass, Lightbulb } from "lucide-react";
import { BrandMark } from "./Brand";
import { examples } from "./examples";
import LiveParticles from "./LiveParticles";

const icons = { research:Compass, learn:BookOpen, build:Code2, create:Lightbulb };

export default function PrismExperience() {
    const [selected, setSelected] = useState<(typeof examples)[number]["id"]>("research");
    const example = examples.find(item => item.id === selected)!;
    return <div className="nx-prism" data-intent={selected}>
        <div className="nx-prism-stage" role="group" aria-label="Explore task examples">
            <div className="nx-prism-core" aria-hidden="true">
                <div className="nx-prism-aura"/>
                <LiveParticles className="nx-prism-halo" mode="halo"/>
                <div className="nx-prism-mark"><BrandMark luminous/></div>
            </div>
            {examples.map(({id,label,color}) => {
                const Icon = icons[id];
                return <button key={id} className={`nx-prism-choice nx-prism-choice--${id}`} type="button" aria-pressed={selected===id} onClick={()=>setSelected(id)}>
                    <span className={`nx-prism-icon nx-color--${color}`}><Icon size={20} strokeWidth={1.65}/></span><span>{label}</span><span className="nx-prism-indicator"/>
                </button>;
            })}
        </div>
        <div className="nx-prism-example">
            <div aria-live="polite"><span className="nx-prism-example-label">Example prompt</span><p>{example.prompt}</p></div>
            <Link href={`/chat?example=${example.id}`} className="nx-prism-try">Try this prompt <ArrowRight size={17}/></Link>
        </div>
    </div>;
}

"use client";
import { memo } from "react";
import { BookOpen, Code2, Compass, Lightbulb, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./Brand";

const prompts=[
    {icon:Compass,label:"Explore a topic",prompt:"Help me explore a topic I'm curious about: ",color:"ocean"},
    {icon:BookOpen,label:"Learn something",prompt:"Explain this concept in simple terms: ",color:"mint"},
    {icon:Code2,label:"Build or code",prompt:"Help me build ",color:"lilac"},
    {icon:Lightbulb,label:"Find an idea",prompt:"Help me brainstorm ideas for ",color:"peach"}
] as const;

function WorkspaceHome({onPrompt}:{onPrompt:(prompt:string)=>void}) {
    return <section className="nx-workspace-empty" aria-labelledby="nx-welcome">
        <div className="nx-workspace-emblem"><BrandMark luminous/></div>
        <h1 id="nx-welcome">What&apos;s on your mind?</h1>
        <div className="nx-prompt-grid">
            {prompts.map(({icon:Icon,label,prompt,color})=><button key={label} type="button" className="nx-prompt-tile" onClick={()=>onPrompt(prompt)}><span className={`nx-prompt-icon nx-color--${color}`}><Icon size={18} strokeWidth={1.65}/></span><span>{label}</span><ArrowUpRight className="nx-prompt-arrow" size={14} strokeWidth={1.65}/></button>)}
        </div>
    </section>;
}
export default memo(WorkspaceHome);

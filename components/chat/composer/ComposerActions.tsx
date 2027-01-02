"use client";
import { ImagePlus, Plus, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useId } from "react";
import AttachmentButton from "../AttachmentButton";
import SendButton from "../SendButton";
import VoiceButton from "../VoiceButton";

interface ComposerActionsProps {
    disabled:boolean;
    loading:boolean;
    canSend:boolean;
    onSend:()=>void;
    onStop?:()=>void;
    onFilesSelected:(files:File[])=>void;
    imageAction?:{enabled:boolean;label:string};
    imageMode:boolean;
    hasFiles:boolean;
    outOfCredits:boolean;
    onCreateImage:()=>void;
    onListening:(active:boolean)=>void;
    onTranscript:(text:string)=>void;
    onNotice:(text:string)=>void;
}
export default function ComposerActions({disabled,loading,canSend,onSend,onStop,onFilesSelected,imageAction,
    imageMode,hasFiles,outOfCredits,onCreateImage,onListening,onTranscript,onNotice}:ComposerActionsProps) {
    const [open,setOpen]=useState(false);
    const tools=useRef<HTMLDivElement>(null);
    const trigger=useRef<HTMLButtonElement>(null);
    const id=useId();
    const auto=useRef<HTMLDetailsElement>(null);
    useEffect(()=>{
        function dismiss(e:Event){
            const menu=auto.current;
            if(menu?.open&&!menu.contains(e.target as Node))menu.open=false;
        }
        document.addEventListener("pointerdown",dismiss);
        document.addEventListener("focusin",dismiss);
        return ()=>{
            document.removeEventListener("pointerdown",dismiss);
            document.removeEventListener("focusin",dismiss);
        };
    },[]);
    useEffect(()=>{
        if(!open)return;
        const outside=(event:Event)=>{if(!tools.current?.contains(event.target as Node))setOpen(false);};
        document.addEventListener("pointerdown",outside);
        document.addEventListener("focusin",outside);
        return ()=>{
            document.removeEventListener("pointerdown",outside);
            document.removeEventListener("focusin",outside);
        };
    },[open]);

    return <div role="group" aria-label="Composer actions" className="nx-composer-actions">
        {!imageMode&&<div ref={tools} className="nx-tools" onKeyDown={e=>{
            if(open&&e.key==="Escape"){e.preventDefault();setOpen(false);trigger.current?.focus();}
        }}>
            <button ref={trigger} type="button" disabled={disabled} className="nx-icon-button" aria-label="Tools" title="Tools"
                aria-expanded={open&&!disabled} aria-controls={open&&!disabled?id:undefined} onClick={()=>setOpen(!open)}><Plus size={22}/></button>
            {open&&!disabled&&<div id={id} className="nx-tool-list" role="group" aria-label="Tools">
                <AttachmentButton onFiles={files=>{onFilesSelected(files);setOpen(false);trigger.current?.focus();}}/>
                {imageAction&&(outOfCredits?<Link href="/pro"><ImagePlus size={19}/> No image credits · Plans</Link>:
                    <button type="button" disabled={!imageAction.enabled||hasFiles} onClick={()=>{setOpen(false);onCreateImage();}}>
                        <ImagePlus size={19}/>{hasFiles?"Remove files to create an image":imageAction.label}
                    </button>)}
            </div>}
        </div>}
        {!imageMode&&<details ref={auto} className="nx-auto" onKeyDown={e=>{if(e.key==="Escape")e.currentTarget.open=false;}}><summary><Sparkles size={15}/> Auto</summary>
            <p>Nexus selects a model or tool for each question. Open the details below a reply to see what was used.</p>
        </details>}
        <VoiceButton disabled={disabled} onListening={onListening} onTranscript={onTranscript} onNotice={onNotice}/>
        <SendButton disabled={!canSend} streaming={loading} hasValue={canSend} onClick={()=>{setOpen(false);onSend();}} onStop={onStop}/>
    </div>;
}

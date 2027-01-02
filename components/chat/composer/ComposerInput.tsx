"use client";
import { memo,useEffect,useRef } from "react";
import AutoResizeTextarea from "../AutoResizeTextarea";
import { useComposerFocus } from "@/hooks/useComposerFocus";
interface ComposerInputProps {
    value:string;
    disabled?:boolean;
    placeholder?:string;
    onChange:(value:string)=>void;
    onSend?:()=>void;
}
function ComposerInput({value,disabled=false,placeholder="Ask Nexus anything…",onChange,onSend}:ComposerInputProps) {
    const ref=useRef<HTMLTextAreaElement>(null);
    const {registerComposer}=useComposerFocus();
    useEffect(()=>{registerComposer(ref.current);return ()=>registerComposer(null);},[registerComposer]);
    return <div className="nx-composer-input"><AutoResizeTextarea ref={ref} value={value} disabled={disabled} placeholder={placeholder} onChange={onChange} onEnter={onSend} className="nx-composer-textarea"/></div>;
}
export default memo(ComposerInput);

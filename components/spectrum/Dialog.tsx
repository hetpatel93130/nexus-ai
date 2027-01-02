"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export default function SpectrumDialog({title,onClose,children}:{title:string;onClose:()=>void;children:ReactNode}) {
    const headingId=useId();
    const ref=useRef<HTMLDialogElement>(null);
    const closeRef=useRef(onClose);
    closeRef.current=onClose;
    useEffect(()=>{
        const dialog=ref.current;
        if(!dialog)return;
        dialog.showModal();
        const close=()=>closeRef.current();
        dialog.addEventListener("close",close);
        return ()=>{dialog.removeEventListener("close",close);if(dialog.open)dialog.close();};
    },[]);
    return <dialog ref={ref} className="nx-dialog" aria-labelledby={headingId} onClick={e=>{if(e.target===e.currentTarget){const rect=e.currentTarget.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)onClose();}}}>
        <div className="nx-dialog-header"><h2 id={headingId}>{title}</h2><button type="button" className="nx-icon-button" aria-label="Close dialog" onClick={onClose}><X size={19}/></button></div>
        {children}
    </dialog>;
}

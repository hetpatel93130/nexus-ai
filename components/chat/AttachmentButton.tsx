"use client";
import { memo,useRef } from "react";
import { Paperclip } from "lucide-react";
function AttachmentButton({onFiles,disabled=false}:{onFiles:(files:File[])=>void;disabled?:boolean}) {
    const input=useRef<HTMLInputElement>(null);
    return <>
        <input ref={input} type="file" multiple hidden accept="image/png,image/jpeg,image/webp,image/gif,application/pdf,text/*,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={e=>{const files=Array.from(e.target.files??[]);if(files.length)onFiles(files);e.target.value="";}}/>
        <button type="button" className="nx-icon-button nx-attach-button" aria-label="Attach files" title="Attach files" disabled={disabled} onClick={()=>input.current?.click()}><Paperclip size={21} strokeWidth={1.7}/> Attach files</button>
    </>;
}
export default memo(AttachmentButton);

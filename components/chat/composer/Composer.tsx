"use client";
import { useCallback, useState } from "react";
import { generateId } from "@/lib/utils/generateId";
import ComposerInput from "./ComposerInput";
import ComposerActions from "./ComposerActions";
import ComposerAttachments from "./ComposerAttachments";
import { focusComposer } from "@/hooks/useComposerFocus";
import { imageActionState, imageDraft } from "./imageDraft";
import type { Allowance } from "@/lib/server/usage/EntitlementPolicy";
import type { ChatAttachment } from "@/types/chat";

interface ComposerProps {
    value:string;
    files:ChatAttachment[];
    onChange:(value:string)=>void;
    onFilesChange:(files:ChatAttachment[])=>void;
    onSend:()=>void;
    loading?:boolean;
    streaming?:boolean;
    onStop?:()=>void;
    allowance?:Allowance|null;
}

export default function Composer({value,files,onChange,onFilesChange,onSend,loading=false,streaming=false,onStop,allowance}:ComposerProps) {
    const [notice,setNotice]=useState("");
    const disabled=loading||streaming;
    const canSend=value.trim().length>0;
    const imageAction=imageActionState(allowance);
    const handleImage=()=>{if(!disabled&&imageAction.enabled){onChange(imageDraft(value));focusComposer();}};
    const handleFiles=useCallback((selected:File[])=>{
        const next=[...files];
        let bytes=files.reduce((sum,file)=>sum+file.size,0);
        let rejected=false;
        for(const file of selected){
            const supported=["image/png","image/jpeg","image/webp","image/gif","application/pdf","application/msword","application/vnd.ms-excel","application/vnd.openxmlformats-officedocument.wordprocessingml.document","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"].includes(file.type)||file.type.startsWith("text/");
            if(!supported||next.length>=8||bytes+file.size>20*1024*1024){rejected=true;continue;}
            if(next.some(f=>f.name===file.name&&f.size===file.size))continue;
            next.push({id:generateId(),name:file.name,type:file.type,size:file.size,url:URL.createObjectURL(file),file});
            bytes+=file.size;
        }
        setNotice(rejected?"Some files could not be attached. Use supported files, up to 8 files and 20 MB total.":"");
        if(next.length!==files.length)onFilesChange(next);
    },[files,onFilesChange]);
    const removeFile=useCallback((index:number)=>{
        const removed=files[index];
        if(removed?.url?.startsWith("blob:"))URL.revokeObjectURL(removed.url);
        onFilesChange(files.filter((_,i)=>i!==index));
        setNotice("");
    },[files,onFilesChange]);
    const handleSend=useCallback(()=>{if(canSend&&!disabled){setNotice("");onSend();}},[canSend,disabled,onSend]);

    return <div className="nx-composer" data-busy={disabled}>
        <ComposerAttachments files={files} onRemove={removeFile}/>
        {notice&&<p className="nx-composer-notice" role="status">{notice}</p>}
        <div className="nx-composer-row">
            <ComposerInput value={value} disabled={disabled} onChange={onChange} onSend={handleSend} placeholder="Ask Nexus anything…"/>
            <ComposerActions disabled={disabled} canSend={canSend} loading={disabled} onSend={handleSend} onStop={onStop} onFilesSelected={handleFiles} imageAction={imageAction} onCreateImage={handleImage}/>
        </div>
    </div>;
}

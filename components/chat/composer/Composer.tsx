"use client";
import { useCallback, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { addAttachments } from "./attachments";
import ComposerInput from "./ComposerInput";
import MasterPrompt from "./MasterPrompt";
import ComposerActions from "./ComposerActions";
import ComposerAttachments from "./ComposerAttachments";
import { focusComposer } from "@/hooks/useComposerFocus";
import { imageActionState } from "./imageDraft";
import type { Allowance } from "@/lib/server/usage/EntitlementPolicy";
import type { ChatAttachment } from "@/types/chat";

interface ComposerProps {
    value:string;
    files:ChatAttachment[];
    onChange:(value:string)=>void;
    onFilesChange:(files:ChatAttachment[])=>void;
    onAddFiles?:(files:File[])=>void;
    onSend:()=>void;
    loading?:boolean;
    unavailable?:boolean;
    onStop?:()=>void;
    allowance?:Allowance|null;
    enterToSend?:boolean;
    imageMode?:boolean;
    setImageMode?:(active:boolean)=>void;
    notice?:string;
    setNotice?:(message:string)=>void;
}

export default function Composer({value,files,onChange,onFilesChange,onAddFiles,onSend,loading=false,unavailable=false,onStop,
    allowance,enterToSend=true,imageMode=false,setImageMode,notice:externalNotice,setNotice:updateNotice}:ComposerProps) {
    const [localNotice,setLocalNotice]=useState("");
    const notice=externalNotice??localNotice;
    const setNotice=updateNotice??setLocalNotice;
    function attach(selected:File[]){
        if(onAddFiles)return onAddFiles(selected);
        const result=addAttachments(files,selected);
        setNotice(result.notice);
        onFilesChange(result.next);
    }
    const [listening,setListening]=useState(false);
    const imageAction=imageActionState(allowance);
    const tooLong=imageMode&&value.trim().length>6000;
    const canSend=!!value.trim()&&!unavailable&&!loading&&!listening&&!tooLong&&(!imageMode||imageAction.enabled);
    const removeFile=useCallback((index:number)=>{
        const removed=files[index];
        if(removed?.url?.startsWith("blob:"))URL.revokeObjectURL(removed.url);
        onFilesChange(files.filter((_,i)=>i!==index));
        setNotice("");
    },[files,onFilesChange,setNotice]);
    function changeMode(active:boolean) {
        setNotice("");
        setImageMode?.(active);
        focusComposer();
    }
    function handleSend(){if(canSend){setNotice("");onSend();}}
    const feedback=tooLong?"Shorten the image description to 6,000 characters.":imageMode&&!imageAction.enabled?imageAction.label:notice;

    return <div className="nx-composer" data-busy={loading}>
        <ComposerAttachments files={files} onRemove={removeFile}/>
        {imageMode&&<button type="button" className="nx-mode" onClick={()=>changeMode(false)} aria-label="Exit image mode">
            <ImagePlus size={15}/> Create an image <X size={14}/>
        </button>}
        {feedback&&<p className="nx-composer-notice" role="status">{feedback}</p>}
        {value.length>0&&!loading&&<MasterPrompt value={value} onChange={onChange} disabled={unavailable||listening}/>}
        <div className="nx-composer-row">
            <ComposerInput value={value} disabled={listening} onChange={onChange} onSend={enterToSend?handleSend:undefined}
                placeholder={listening?"Listening…":imageMode?"Describe your image…":files.length?"Ask about your files…":"Ask Nexus anything…"}/>
            <ComposerActions disabled={unavailable||loading||listening} canSend={canSend} loading={loading} onSend={handleSend}
                onStop={onStop} onFilesSelected={attach} imageAction={setImageMode?imageAction:undefined} imageMode={imageMode}
                hasFiles={!!files.length} onCreateImage={()=>changeMode(true)} outOfCredits={allowance?.imagesLeft===0}
                onTranscript={text=>onChange([value.trimEnd(),text.trim()].filter(Boolean).join(" "))}
                onListening={setListening} onNotice={setNotice}/>
        </div>
    </div>;
}

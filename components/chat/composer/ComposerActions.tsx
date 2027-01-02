"use client";
import { ImagePlus } from "lucide-react";
import { memo } from "react";
import AttachmentButton from "../AttachmentButton";
import SendButton from "../SendButton";
interface ComposerActionsProps {
    disabled?:boolean;
    loading?:boolean;
    canSend:boolean;
    onSend:()=>void;
    onStop?:()=>void;
    onFilesSelected:(files:File[])=>void;
    imageAction?:{enabled:boolean;label:string};
    onCreateImage?:()=>void;
}
function ComposerActions({disabled=false,loading=false,canSend,onSend,onStop,onFilesSelected,imageAction,onCreateImage}:ComposerActionsProps) {
    return <div role="group" aria-label="Composer actions" className="nx-composer-actions"><AttachmentButton disabled={disabled} onFiles={onFilesSelected}/>{imageAction&&<button type="button" className="nx-icon-button nx-image-button" disabled={disabled||!imageAction.enabled} aria-label={imageAction.label} title={imageAction.label} onClick={onCreateImage}><ImagePlus size={20} strokeWidth={1.65}/></button>}<SendButton disabled={disabled||!canSend} streaming={loading} hasValue={canSend} onClick={onSend} onStop={onStop}/></div>;
}
export default memo(ComposerActions);

"use client";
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
}
function ComposerActions({disabled=false,loading=false,canSend,onSend,onStop,onFilesSelected}:ComposerActionsProps) {
    return <div role="group" aria-label="Composer actions" className="nx-composer-actions"><AttachmentButton disabled={disabled} onFiles={onFilesSelected}/><SendButton disabled={disabled||!canSend} streaming={loading} hasValue={canSend} onClick={onSend} onStop={onStop}/></div>;
}
export default memo(ComposerActions);

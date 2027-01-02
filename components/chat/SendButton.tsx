"use client";
import { memo } from "react";
import { ArrowUp,Square } from "lucide-react";
interface SendButtonProps {
    disabled?:boolean;
    loading?:boolean;
    streaming?:boolean;
    hasValue?:boolean;
    onClick:()=>void;
    onStop?:()=>void;
}
function SendButton({disabled=false,loading=false,streaming=false,hasValue=false,onClick,onStop}:SendButtonProps) {
    const busy=loading||streaming;
    return <button type="button" className="nx-send-button" data-active={hasValue&&!disabled} data-busy={busy} aria-label={busy?"Stop generating":"Send message"} disabled={disabled&&!busy} onClick={busy?onStop:onClick}><span className="nx-send-arrow" aria-hidden="true"><ArrowUp size={22} strokeWidth={2}/></span><span className="nx-send-stop" aria-hidden="true"><Square size={14} fill="currentColor" strokeWidth={1.65}/></span></button>;
}
export default memo(SendButton);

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
    return <button type="button" className="nx-send-button" data-active={hasValue&&!disabled} data-busy={busy} aria-label={busy?"Stop generating":"Send message"} disabled={disabled&&!busy} onClick={busy?onStop:onClick}>{busy?<Square size={15} fill="currentColor"/>:<ArrowUp size={22} strokeWidth={2}/>}</button>;
}
export default memo(SendButton);

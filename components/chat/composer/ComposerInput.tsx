"use client";

import { memo } from "react";
import AutoResizeTextarea from "../AutoResizeTextarea";

interface ComposerInputProps {
    value: string;
    disabled?: boolean;
    placeholder?: string;
    onChange: (value: string) => void;
    onSend: () => void;
}

function ComposerInput({
    value,
    disabled = false,
    placeholder = "Ask Nexus AI anything...",
    onChange,
    onSend,
}: ComposerInputProps) {
    return (
        <div className="flex min-w-0 flex-1">
            <AutoResizeTextarea
                value={value}
                disabled={disabled}
                placeholder={placeholder}
                onChange={onChange}
                onEnter={onSend}
            />
        </div>
    );
}

export default memo(ComposerInput);
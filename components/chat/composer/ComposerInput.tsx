"use client";

import { memo } from "react";

import AutoResizeTextarea from "../AutoResizeTextarea";
import AnimatedPlaceholder from "./AnimatedPlaceholder";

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
    const showAnimatedPlaceholder =
        !disabled && value.trim().length === 0;

    return (
        <div className="relative flex min-w-0 flex-1 items-end">
            {showAnimatedPlaceholder && (
                <AnimatedPlaceholder active />
            )}

            <AutoResizeTextarea
                value={value}
                disabled={disabled}
                placeholder=""
                onChange={onChange}
                onEnter={onSend}
            />
        </div>
    );
}

export default memo(ComposerInput);
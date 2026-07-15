"use client";

import {
    memo,
    useEffect,
    useRef,
} from "react";

import AutoResizeTextarea from "../AutoResizeTextarea";
import AnimatedPlaceholder from "./AnimatedPlaceholder";

import { useComposerFocus } from "@/hooks/useComposerFocus";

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
    placeholder = "Ask Nexus anything...",
    onChange,
    onSend,
}: ComposerInputProps) {
    const textareaRef =
        useRef<HTMLTextAreaElement>(null);

    const { registerComposer } =
        useComposerFocus();

    useEffect(() => {
        registerComposer(textareaRef.current);

        return () => registerComposer(null);
    }, [registerComposer]);

    const showAnimatedPlaceholder =
        !disabled && value.trim().length === 0;

    const placeholderText =
        value.length === 0
            ? "Nexus is waiting for your question…"
            : placeholder;

    return (
        <div
            className="
                relative

                flex
                min-w-0
                flex-1
                items-end

                [transform:translateZ(0)]
            "
        >
            {showAnimatedPlaceholder && (
                <AnimatedPlaceholder
                    key={placeholderText}
                    active
                    text={placeholderText}
                />
            )}

            <div className="relative w-full">
                <AutoResizeTextarea
                    ref={textareaRef}
                    value={value}
                    disabled={disabled}
                    placeholder=""
                    onChange={onChange}
                    onEnter={onSend}
                    aria-label="Message Nexus AI"
                    className="
                        caret-cyan-300

                        transition-[color,opacity]
                        duration-200

                        will-change-[height]
                    "
                />
            </div>
        </div>
    );
}

export default memo(ComposerInput);
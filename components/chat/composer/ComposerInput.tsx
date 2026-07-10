"use client";

import {
    memo,
    useEffect,
    useMemo,
    useRef,
    useState,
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

    const {
        registerComposer,
    } = useComposerFocus();

    const [focused, setFocused] =
        useState(false);

    useEffect(() => {
        registerComposer(textareaRef.current);

        return () => {
            registerComposer(null);
        };
    }, [registerComposer]);

    const currentPlaceholder =
        useMemo(() => {
            if (value.length > 0) {
                return placeholder;
            }

            return "Nexus is waiting for your question…";
        }, [value, placeholder]);

    const showAnimatedPlaceholder =
        !disabled &&
        value.trim().length === 0;

    return (
        <div className="relative flex min-w-0 flex-1 items-end">
            {showAnimatedPlaceholder && (
                <AnimatedPlaceholder
                    key={currentPlaceholder}
                    active
                    text={currentPlaceholder}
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
                    onFocus={() =>
                        setFocused(true)
                    }
                    onBlur={() =>
                        setFocused(false)
                    }
                    className="
                        caret-cyan-300
                        transition-all
                        duration-300
                    "
                />
            </div>
        </div>
    );
}

export default memo(ComposerInput);
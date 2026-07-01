"use client";

import {
    forwardRef,
    memo,
    useEffect,
    useImperativeHandle,
    useRef,
} from "react";

interface AutoResizeTextareaProps {
    value: string;
    placeholder?: string;
    disabled?: boolean;
    onChange: (value: string) => void;
    onEnter?: () => void;
}

const AutoResizeTextarea = forwardRef<
    HTMLTextAreaElement,
    AutoResizeTextareaProps
>(
    (
        {
            value,
            placeholder,
            disabled = false,
            onChange,
            onEnter,
        },
        ref
    ) => {
        const textareaRef = useRef<HTMLTextAreaElement>(null);

        useImperativeHandle(ref, () => textareaRef.current!, []);

        useEffect(() => {
            const textarea = textareaRef.current;

            if (!textarea) return;

            textarea.style.height = "0px";

            const scrollHeight = textarea.scrollHeight;

            textarea.style.height =
                Math.min(scrollHeight, 220) + "px";
        }, [value]);

        const handleKeyDown = (
            e: React.KeyboardEvent<HTMLTextAreaElement>
        ) => {
            if (
                e.key === "Enter" &&
                !e.shiftKey
            ) {
                e.preventDefault();

                onEnter?.();
            }
        };

        return (
            <textarea
                ref={textareaRef}
                rows={1}
                value={value}
                disabled={disabled}
                placeholder={placeholder}
                onKeyDown={handleKeyDown}
                onChange={(e) =>
                    onChange(e.target.value)
                }
                className="
                    w-full
                    resize-none
                    overflow-y-auto
                    bg-transparent
                    px-0
                    py-0
                    text-[15px]
                    leading-7
                    text-white
                    placeholder:text-zinc-500
                    outline-none
                    scrollbar-thin
                    scrollbar-thumb-white/10
                    scrollbar-track-transparent
                "
            />
        );
    }
);

AutoResizeTextarea.displayName =
    "AutoResizeTextarea";

export default memo(AutoResizeTextarea);
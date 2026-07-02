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

const MAX_HEIGHT = 220;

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
        const textareaRef =
            useRef<HTMLTextAreaElement>(null);

        useImperativeHandle(
            ref,
            () => textareaRef.current!,
            []
        );

        useEffect(() => {
            const textarea = textareaRef.current;

            if (!textarea) return;

            textarea.style.transition =
                "height 160ms cubic-bezier(.2,.8,.2,1)";

            textarea.style.height = "0px";

            textarea.style.height = `${Math.min(
                textarea.scrollHeight,
                MAX_HEIGHT
            )}px`;
        }, [value]);

        const handleKeyDown = (
            e: React.KeyboardEvent<HTMLTextAreaElement>
        ) => {
            if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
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
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="sentences"
                onKeyDown={handleKeyDown}
                onChange={(e) =>
                    onChange(e.target.value)
                }
                className="
                    w-full
                    min-h-[40px]
                    max-h-[220px]

                    resize-none
                    overflow-y-auto
                    overscroll-contain

                    bg-transparent

                    px-0
                    py-1

                    text-[18px]
                    md:text-[20px]

                    font-normal
                    leading-8
                    tracking-[-0.01em]

                    text-white
                    caret-white

                    placeholder:text-zinc-500
                    placeholder:font-normal

                    selection:bg-white/20

                    outline-none
                    focus:outline-none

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
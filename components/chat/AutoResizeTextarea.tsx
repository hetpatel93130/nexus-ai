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
    autoFocus?: boolean;

    onChange: (value: string) => void;
    onEnter?: () => void;

    onFocus?: React.FocusEventHandler<HTMLTextAreaElement>;
    onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;

    className?: string;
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
            autoFocus = false,
            onChange,
            onEnter,
            onFocus,
            onBlur,
            className = "",
        },
        ref
    ) => {
        const textareaRef = useRef<HTMLTextAreaElement>(null);

        useImperativeHandle(ref, () => textareaRef.current!, []);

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
                autoFocus={autoFocus}
                onFocus={onFocus}
                onBlur={onBlur}
                onKeyDown={handleKeyDown}
                onChange={(e) => {
                    console.log(
                        "[TEXTAREA]",
                        JSON.stringify(e.target.value),
                        e.target.value.length
                    );

                    onChange(e.target.value);
                }}
                className={`
        w-full
        min-h-[40px]
        max-h-[220px]

        resize-none
        overflow-y-auto
        overscroll-contain

        bg-transparent

        px-0
        py-1

        text-[20px]
md:text-[22px]

        font-medium
        leading-[2.15rem]
        tracking-[-0.01em]

        text-white
        caret-cyan-300
        selection:bg-cyan-400/30

        placeholder:text-zinc-500

        outline-none
        focus:outline-none

        transition-all
        duration-300

        scrollbar-thin
        scrollbar-thumb-white/10
        scrollbar-track-transparent

        ${className}
    `}
            />
        );
    }
);

AutoResizeTextarea.displayName = "AutoResizeTextarea";

export default memo(AutoResizeTextarea);
"use client";
import {
    forwardRef,
    memo,
    useImperativeHandle,
    useLayoutEffect,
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

        useImperativeHandle(
            ref,
            () => textareaRef.current as HTMLTextAreaElement
        );

        useLayoutEffect(() => {
            const textarea = textareaRef.current;
            if (!textarea) return;

            textarea.style.transition =
                "height 120ms cubic-bezier(0.22,1,0.36,1)";

            textarea.style.height = "auto";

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
                spellCheck={true}
                autoComplete="off"
                autoCorrect="on"
                autoCapitalize="sentences"
                enterKeyHint="send"
                autoFocus={autoFocus}
                onFocus={onFocus}
                onBlur={onBlur}
                onKeyDown={handleKeyDown}
                onChange={(e) => {
                    onChange(e.target.value);
                }}
                className={`
        w-full
       min-h-[44px]
        max-h-[240px]

        resize-none
        overflow-y-auto
        overscroll-contain

        bg-transparent

        px-0
        py-1

      text-[18px]
sm:text-[20px]
lg:text-[22px]

        font-medium
        leading-[1.7]
        tracking-[-0.01em]

        text-white
        caret-cyan-300
        selection:bg-cyan-400/30

        placeholder:text-zinc-500

        outline-none
        focus:outline-none

        transition-[color,opacity]
        duration-200

        scrollbar-thin

touch-pan-y

[-webkit-overflow-scrolling:touch]

[scrollbar-gutter:stable]

[backface-visibility:hidden]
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
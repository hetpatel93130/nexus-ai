"use client";

import { memo } from "react";
import CopyButton from "./CopyButton";

interface CodeBlockProps {
    language?: string;
    code: string;
    children: React.ReactNode;
}

function CodeBlock({
    language = "text",
    code,
    children,
}: CodeBlockProps) {
    return (
        <div
            className="
        my-6

        overflow-hidden

        rounded-[24px]

        border
        border-white/8

        bg-[#0B1220]/96

        shadow-[0_12px_40px_rgba(0,0,0,0.24)]

        backdrop-blur-xl

        [transform:translateZ(0)]

        [backface-visibility:hidden]
    "
        >
            <div
                className="
        flex
        items-center
        justify-between

        border-b
        border-white/8

        bg-white/[0.045]

        px-4
        py-3
    "
            >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    {language}
                </span>

                <CopyButton
                    text={code}
                    label="Copy Code"
                />
            </div>

            <pre
                tabIndex={0}

                className="
        overflow-x-auto
font-mono


selection:bg-cyan-500/25
touch-pan-x

[-webkit-overflow-scrolling:touch]
        overscroll-x-contain
        [scrollbar-gutter:stable]
        px-5
py-4
        text-[13px]

sm:text-[14px]
       leading-[1.8]
    "
            >
                {children}
            </pre>
        </div>
    );
}

export default memo(
    CodeBlock,
    (prev, next) =>
        prev.language === next.language &&
        prev.code === next.code &&
        prev.children === next.children
);
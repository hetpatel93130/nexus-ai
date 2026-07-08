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
        <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0B1220]/95 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    {language}
                </span>

                <CopyButton
                    text={code}
                    label="Copy Code"
                />
            </div>

            <pre
                className="
        overflow-x-auto
        overscroll-x-contain
        [scrollbar-gutter:stable]
        p-5
        text-[14px]
        leading-7
    "
            >
                {children}
            </pre>
        </div>
    );
}

export default memo(CodeBlock);
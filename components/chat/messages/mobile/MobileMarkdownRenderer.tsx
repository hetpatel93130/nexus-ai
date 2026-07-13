"use client";

import { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { mobileMarkdownComponents } from "./MobileMarkdownComponents";

interface MobileMarkdownRendererProps {
    content: string;
}

function MobileMarkdownRenderer({
    content,
}: MobileMarkdownRendererProps) {
    return (
        <div
            className="
                w-full
                max-w-full

                overflow-x-hidden

                break-words

                text-[16px]
                leading-[1.8]

                text-zinc-200

                antialiased

                selection:bg-cyan-500/30
            "
        >
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={mobileMarkdownComponents}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
}

export default memo(MobileMarkdownRenderer);
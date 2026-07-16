"use client";

import { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";

import { markdownComponents } from "./MarkdownComponents";

import "./MarkdownTheme.css";
import "katex/dist/katex.min.css";

interface MarkdownRendererProps {
    content: string;
}

function normalizeLatexDelimiters(
    text: string
): string {
    return text
        .replace(
            /\\\(([\s\S]*?)\\\)/g,
            (_, math) => `$${math}$`
        )
        .replace(
            /\\\[([\s\S]*?)\\\]/g,
            (_, math) => `$$\n${math}\n$$`
        );
}

function MarkdownRenderer({
    content,
}: MarkdownRendererProps) {
    return (
        <div
            className="
                nexus-markdown

                w-full
                max-w-full

                overflow-x-hidden

                break-words

                text-[15px]
                sm:text-[16px]

                leading-7
                sm:leading-8

                text-zinc-200

                [&_*]:max-w-full
            "
        >
            <ReactMarkdown
                skipHtml
                remarkPlugins={[
                    remarkGfm,
                    remarkMath,
                ]}
                rehypePlugins={[
                    rehypeHighlight,
                    rehypeKatex,
                ]}
                components={markdownComponents}
            >
                {normalizeLatexDelimiters(content)}
            </ReactMarkdown>
        </div>
    );
}

export default memo(
    MarkdownRenderer,
    (prev, next) =>
        prev.content === next.content
);
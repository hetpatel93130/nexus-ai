"use client";

import { memo } from "react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

import CodeBlock from "./CodeBlock";
import { formatResponse } from "@/lib/chat/response/ResponseNormalizer";

interface MarkdownRendererProps {
    content: string;
}

const components: Components = {
    h1: ({ children }) => (
        <h1 className="mb-5 mt-8 text-3xl
sm:text-4xl font-bold tracking-tight text-white">
            {children}
        </h1>
    ),

    h2: ({ children }) => (
        <h2 className="mb-4 mt-8 text-2xl
sm:text-3xl font-semibold text-white">
            {children}
        </h2>
    ),

    h3: ({ children }) => (
        <h3 className="mb-3 mt-6 text-xl
sm:text-2xl font-semibold text-white">
            {children}
        </h3>
    ),

    h4: ({ children }) => (
        <h4 className="mb-3 mt-5 text-lg
sm:text-xl font-semibold text-white">
            {children}
        </h4>
    ),

    p: ({ children }) => (
        <p
            className="
            mb-5

            whitespace-pre-wrap

            break-words
text-[15px]

sm:text-[16px]

leading-7

sm:leading-8

            text-zinc-200

            last:mb-0
        "
        >
            {children}
        </p>
    ),

    strong: ({ children }) => (
        <strong className="font-semibold text-white">
            {children}
        </strong>
    ),

    em: ({ children }) => (
        <em className="italic text-zinc-100">
            {children}
        </em>
    ),

    ul: ({ children }) => (
        <ul className="mb-5 list-disc space-y-3 pl-6">
            {children}
        </ul>
    ),

    ol: ({ children }) => (
        <ol className="mb-5 list-decimal space-y-3 pl-6">
            {children}
        </ol>
    ),

    li: ({ children }) => (
        <li className="leading-8 text-zinc-200">
            {children}
        </li>
    ),

    hr: () => (
        <hr className="my-8 border-white/10" />
    ),

    blockquote: ({ children }) => (
        <blockquote className="my-6 rounded-[22px] border-l-[3px] border-cyan-400 bg-cyan-500/5 px-5 py-4 italic text-zinc-300">
            {children}
        </blockquote>
    ),

    a: ({ href, children }) => (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-cyan-400 underline underline-offset-4 transition-colors
duration-200 hover:text-cyan-300"
        >
            {children}
        </a>
    ),
    img: ({ src, alt }) => (
        <img
            src={src ?? ""}
            alt={alt ?? ""}
            loading="lazy"
            decoding="async"
            className="
            my-6
            w-full
            max-h-[720px]
            rounded-2xl
            border
            shadow-[0_8px_30px_rgba(0,0,0,0.18)]
            border-white/10
            object-contain
        "
        />
    ),

    table: ({ children }) => (
        <div className="my-6 overflow-x-auto rounded-2xl backdrop-blur-xl border border-white/10">
            <table className="min-w-full border-collapse">
                {children}
            </table>
        </div>
    ),

    thead: ({ children }) => (
        <thead className="bg-white/5">
            {children}
        </thead>
    ),

    tbody: ({ children }) => (
        <tbody>
            {children}
        </tbody>
    ),

    tr: ({ children }) => (
        <tr className="border-b border-white/10">
            {children}
        </tr>
    ),

    th: ({ children }) => (
        <th className="border border-white/10 px-4 py-3 text-left font-semibold text-white">
            {children}
        </th>
    ),

    td: ({ children }) => (
        <td className="border border-white/10 px-4 py-3 text-zinc-200">
            {children}
        </td>
    ),
    code({ children, className, ...props }) {
        const match =
            /language-([^\s]+)/.exec(className ?? "");

        const code = String(children).replace(/\n$/, "");

        if (!match) {
            return (
                <code
                    {...props}
                    className="rounded-lg border border-white/10 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[0.92em] text-cyan-300"
                >
                    {children}
                </code>
            );
        }

        return (
            <CodeBlock
                language={match[1]}
                code={code}
            >
                <code
                    {...props}
                    className={className}
                >
                    {children}
                </code>
            </CodeBlock>
        );
    },
};

function MarkdownRenderer({
    content,
}: MarkdownRendererProps) {


    return (
        <div
            className="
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
                components={components}
            >
                {formatResponse(content)}
            </ReactMarkdown>
        </div>
    );
}

export default memo(
    MarkdownRenderer,
    (prev, next) =>
        prev.content === next.content
);
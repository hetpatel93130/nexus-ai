"use client";

import type { Components } from "react-markdown";

import MobileCodeBlock from "./MobileCodeBlock";
import MobileInlineCode from "./MobileInlineCode";
import MobileBlockquote from "./MobileBlockquote";
import MobileTable from "./MobileTable";

export const mobileMarkdownComponents: Components = {
    h1: ({ children }) => (
        <h1
            className="
                mb-5
                mt-8

                text-[30px]
                font-bold
                leading-tight
                tracking-tight

                text-white
            "
        >
            {children}
        </h1>
    ),

    h2: ({ children }) => (
        <h2
            className="
                mb-4
                mt-7

                text-[26px]
                font-semibold

                leading-tight

                text-white
            "
        >
            {children}
        </h2>
    ),

    h3: ({ children }) => (
        <h3
            className="
                mb-3
                mt-6

                text-[22px]
                font-semibold

                text-white
            "
        >
            {children}
        </h3>
    ),

    h4: ({ children }) => (
        <h4
            className="
                mb-3
                mt-5

                text-[19px]
                font-semibold

                text-white
            "
        >
            {children}
        </h4>
    ),

    p: ({ children }) => (
        <p
            className="
                mb-5

                whitespace-pre-wrap

                break-words

                text-[16px]

                leading-[1.85]

                text-zinc-200

                last:mb-0
            "
        >
            {children}
        </p>
    ),

    strong: ({ children }) => (
        <strong
            className="
                font-semibold

                text-white
            "
        >
            {children}
        </strong>
    ),

    em: ({ children }) => (
        <em
            className="
                italic

                text-zinc-100
            "
        >
            {children}
        </em>
    ),

    ul: ({ children }) => (
        <ul
            className="
                mb-5

                list-disc

                space-y-2.5

                pl-6

                text-zinc-200
            "
        >
            {children}
        </ul>
    ),

    ol: ({ children }) => (
        <ol
            className="
                mb-5

                list-decimal

                space-y-2.5

                pl-6

                text-zinc-200
            "
        >
            {children}
        </ol>
    ),

    li: ({ children }) => (
        <li
            className="
                leading-8
            "
        >
            {children}
        </li>
    ),

    a: ({ href, children }) => (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="
                font-medium

                text-cyan-300

                underline

                underline-offset-4
            "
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
                my-5

                w-full

                rounded-2xl

                border
                border-white/10

                object-contain
            "
        />
    ),

    hr: () => (
        <hr
            className="
                my-7

                border-white/10
            "
        />
    ),

    blockquote: ({ children }) => (
        <MobileBlockquote>
            {children}
        </MobileBlockquote>
    ),

    table: ({ children }) => (
        <MobileTable>
            {children}
        </MobileTable>
    ),

    code({ children, className }) {
        const match =
            /language-([^\s]+)/.exec(
                className ?? ""
            );

        const code = String(children).replace(
            /\n$/,
            ""
        );

        if (!match) {
            return (
                <MobileInlineCode>
                    {children}
                </MobileInlineCode>
            );
        }

        return (
            <MobileCodeBlock
                language={match[1]}
                code={code}
            />
        );
    },
};
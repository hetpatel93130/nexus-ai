"use client";

import { memo, useState } from "react";

import { Check, Copy } from "lucide-react";

interface MobileCodeBlockProps {
    language: string;
    code: string;
    children?: React.ReactNode;
}

function MobileCodeBlock({
    language,
    code,
}: MobileCodeBlockProps) {
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(code);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 1800);
        } catch {
            // ignore
        }
    }

    return (
        <div
            className="
                my-5

                overflow-hidden

                rounded-2xl

                border
                border-white/10

                bg-[#0B0F17]

                shadow-[0_8px_24px_rgba(0,0,0,.28)]
            "
        >
            {/* Header */}

            <div
                className="
                    flex
                    items-center
                    justify-between

                    border-b
                    border-white/8

                    bg-white/[0.03]

                    px-4
                    py-2.5
                "
            >
                <span
                    className="
                        truncate

                        text-[11px]

                        font-medium

                        uppercase

                        tracking-[0.16em]

                        text-cyan-300
                    "
                >
                    {language}
                </span>

                <button
                    type="button"
                    onClick={handleCopy}
                    className="
                        flex
                        items-center
                        gap-1.5

                        rounded-lg

                        px-2.5
                        py-1.5

                        text-xs

                        text-zinc-300

                        transition-all

                        hover:bg-white/5

                        active:scale-95
                    "
                >
                    {copied ? (
                        <>
                            <Check size={14} />
                            Copied
                        </>
                    ) : (
                        <>
                            <Copy size={14} />
                            Copy
                        </>
                    )}
                </button>
            </div>

            {/* Code */}

            <div
                className="
                    overflow-x-auto

                    overscroll-x-contain

                    [-webkit-overflow-scrolling:touch]
                "
            >
                <pre
                    className="
                        min-w-max

                        p-4

                        text-[13px]

                        leading-6

                        text-zinc-200
                    "
                >
                    <code
                        className="
                            whitespace-pre
                            font-mono
                        "
                    >
                        {code}
                    </code>
                </pre>
            </div>
        </div>
    );
}

export default memo(MobileCodeBlock);
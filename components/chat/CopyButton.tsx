"use client";

import { memo, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
    text: string;
    label?: string;
    className?: string;
}

function CopyButton({
    text,
    label = "Copy",
    className = "",
}: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    const fallbackCopy = (value: string) => {
        const textarea = document.createElement("textarea");

        textarea.value = value;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);

        textarea.focus();
        textarea.select();

        try {
            document.execCommand("copy");
        } finally {
            document.body.removeChild(textarea);
        }
    };

    const handleCopy = async () => {
        try {
            if (
                navigator.clipboard &&
                window.isSecureContext
            ) {
                await navigator.clipboard.writeText(text);
            } else {
                fallbackCopy(text);
            }

            setCopied(true);

            window.setTimeout(() => {
                setCopied(false);
            }, 1800);
        } catch {
            try {
                fallbackCopy(text);

                setCopied(true);

                window.setTimeout(() => {
                    setCopied(false);
                }, 1800);
            } catch {
                console.error("Copy failed");
            }
        }
    };

    return (
        <button
            type="button"
            onClick={handleCopy}
            aria-label={label}
            className={`
                group

                inline-flex
                items-center
                gap-2

                min-h-11

                rounded-xl

                border
                border-white/10

                bg-white/[0.04]

                px-3.5
                py-2.5

                text-[13px]
                font-medium

                text-zinc-300

                backdrop-blur-xl

                transition-all
                duration-300

                hover:border-cyan-400/25
                hover:bg-cyan-500/8
                hover:text-white

                active:scale-[0.96]

                ${className}
            `}
        >
            {copied ? (
                <>
                    <Check
                        size={16}
                        className="text-emerald-400"
                    />

                    <span>Copied</span>
                </>
            ) : (
                <>
                    <Copy
                        size={16}
                        className="
                            transition-transform
                            duration-300

                            group-hover:scale-110
                        "
                    />

                    <span>{label}</span>
                </>
            )}
        </button>
    );
}

export default memo(CopyButton);
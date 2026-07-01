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

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);

            setCopied(true);

            window.setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch (error) {
            console.error("Failed to copy:", error);
        }
    };

    return (
        <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-300 transition-all duration-200 hover:border-cyan-400/30 hover:bg-white/10 hover:text-white active:scale-95 ${className}`}
            aria-label={label}
        >
            {copied ? (
                <>
                    <Check
                        size={15}
                        className="text-green-400"
                    />
                    <span>Copied</span>
                </>
            ) : (
                <>
                    <Copy size={15} />
                    <span>{label}</span>
                </>
            )}
        </button>
    );
}

export default memo(CopyButton);
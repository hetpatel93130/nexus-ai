"use client";

import { ReactNode } from "react";

interface PromptBubbleProps {
    children: ReactNode;
}

export default function PromptBubble({
    children,
}: PromptBubbleProps) {
    return (
        <div>
            <p className="mb-2 text-sm font-medium text-cyan-300">
                You
            </p>

            <div className="inline-flex max-w-full rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-5 py-3 text-white">
                {children}
            </div>
        </div>
    );
}
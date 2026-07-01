"use client";

import { ReactNode } from "react";
import { Brain } from "lucide-react";

interface ResponseBubbleProps {
    children: ReactNode;
    title?: string;
}

export default function ResponseBubble({
    children,
    title = "Nexus",
}: ResponseBubbleProps) {
    return (
        <div>
            <div className="mb-3 flex items-center gap-2">
                <Brain
                    size={18}
                    className="text-cyan-300"
                />

                <span className="text-sm font-medium text-cyan-300">
                    {title}
                </span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 leading-8 text-white/80">
                {children}
            </div>
        </div>
    );
}
"use client";

import { memo } from "react";
import { Brain, ChevronDown } from "lucide-react";

interface RoutingPillProps {
    model: string;
    expanded: boolean;
    onToggle: () => void;
}

function RoutingPill({
    model,
    expanded,
    onToggle,
}: RoutingPillProps) {
    return (
        <button
            type="button"
            onClick={onToggle}
            className="
        group
        mt-4
        inline-flex
        items-center
        gap-3
        rounded-full
        border
        border-cyan-400/20
        bg-cyan-500/[0.05]
        px-4
        py-2
        backdrop-blur-xl
        shadow-[0_0_20px_rgba(34,211,238,.08)]
        transition-all
        duration-300
        hover:border-cyan-300/60
        hover:bg-cyan-400/10
        hover:shadow-[0_0_45px_rgba(34,211,238,.35)]
        active:scale-[0.98]
    "
        >
            <Brain
                size={16}
                className="text-cyan-300"
            />

            <div className="flex flex-col items-start">
                <span className="text-[11px] uppercase tracking-[0.18em] text-cyan-300/80">
                    Nexus Decision
                </span>

                <span className="text-sm font-medium text-white">
                    {model}
                </span>
            </div>

            <ChevronDown
                size={16}
                className={`
        text-cyan-300
        transition-transform
        duration-300
        ${expanded ? "rotate-180" : ""}
    `}
            />
        </button>
    );
}

export default memo(RoutingPill);
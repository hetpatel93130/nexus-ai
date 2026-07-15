"use client";

import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    Brain,
    Clock3,
    Server,
} from "lucide-react";

interface RoutingData {
    model?: string;
    provider?: string;
    latency?: number;
    score?: number;
    fallback?: boolean;
    reasoning?: number;
    coding?: number;
    vision?: number;
    reliability?: number;
}

interface RoutingDetailsProps {
    open: boolean;
    routing: RoutingData;
}

function ScoreRow({
    label,
    value,
}: {
    label: string;
    value?: number;
}) {
    const score = Math.max(
        0,
        Math.min(value ?? 0, 100)
    );

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
                <span className="text-[13px] sm:text-sm text-zinc-300">
                    {label}
                </span>

                <span className="text-[13px] sm:text-sm font-semibold text-cyan-300">
                    {value ?? "--"}
                </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{
                        width: `${score}%`,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 140,
                        damping: 20,
                    }}
                    className="
    h-full
    rounded-full
    bg-gradient-to-r
    from-cyan-500
    via-cyan-300
    to-cyan-200
    shadow-[0_0_14px_rgba(34,211,238,.28)]
"
                />
            </div>
        </div>
    );
}

function RoutingDetails({
    open,
    routing,
}: RoutingDetailsProps) {
    return (
        <AnimatePresence initial={false}>
            {open && (
                <motion.div
                    initial={{
                        opacity: 0,
                        y: -6,
                        scale: 0.98,
                        height: 0,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        height: "auto",
                    }}
                    exit={{
                        opacity: 0,
                        y: -6,
                        scale: 0.98,
                        height: 0,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 28,
                    }}
                    className="
                        relative
                        mt-3

                        overflow-hidden

                        rounded-[24px]
                        sm:rounded-3xl

                        border
                        border-cyan-400/20

                        bg-gradient-to-br
                        from-cyan-500/[0.08]
                        via-[#08111E]
                        to-[#060B15]

                        backdrop-blur-3xl

                        shadow-[0_14px_40px_rgba(0,0,0,0.20)]
                        [transform:translateZ(0)]
[backface-visibility:hidden]

transition-[border-color,box-shadow]
duration-300
                    "
                >
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

                    <div
                        className="
                            space-y-5
                            sm:space-y-7

                            p-4
                            sm:p-6
                        "
                    >
                        <div
                            className="
                                rounded-2xl

                                border
                                border-cyan-400/15

                                bg-gradient-to-br
                                from-cyan-500/[0.08]
                                via-white/[0.04]
                                to-white/[0.02]

                                p-4
                                sm:p-5
                            "
                        >
                            <div className="mb-3 flex items-center gap-2">
                                <Brain
                                    size={16}
                                    className="text-cyan-300"
                                />

                                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">
                                    Selected Model
                                </p>
                            </div>

                            <div className="flex items-center justify-between gap-3">
                                <p className="truncate text-[15px] sm:text-lg font-semibold text-white">
                                    {routing.model ?? "--"}
                                </p>

                                {routing.fallback && (
                                    <span className="shrink-0 rounded-xl border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-[11px] font-medium text-amber-300">
                                        Fallback
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div className="flex items-center justify-between">
                                <span className="text-[13px] sm:text-sm text-zinc-400">
                                    Nexus Score
                                </span>

                                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-[13px] sm:text-sm font-semibold text-cyan-300">
                                    {routing.score
                                        ? `${Math.round(routing.score * 100)}%`
                                        : "--"}
                                </span>
                            </div>

                            <ScoreRow
                                label="Reasoning"
                                value={routing.reasoning}
                            />

                            <ScoreRow
                                label="Coding"
                                value={routing.coding}
                            />

                            <ScoreRow
                                label="Vision"
                                value={routing.vision}
                            />

                            <ScoreRow
                                label="Reliability"
                                value={routing.reliability}
                            />
                        </div>

                        <div className="grid gap-3 sm:gap-5 md:grid-cols-2">
                            <div
                                className="
                                    rounded-2xl

                                    border
                                    border-cyan-400/10

                                    bg-gradient-to-br
                                    from-white/[0.05]
                                    to-cyan-500/[0.03]

                                    p-4
                                    sm:p-5
                                "
                            >
                                <div className="mb-3 flex items-center gap-2">
                                    <Server
                                        size={16}
                                        className="text-cyan-300"
                                    />

                                    <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">
                                        Provider
                                    </p>
                                </div>

                                <p className="break-words text-[15px] sm:text-base font-medium text-white">
                                    {routing.provider ?? "--"}
                                </p>
                            </div>

                            <div
                                className="
                                    rounded-2xl

                                    border
                                    border-cyan-400/10

                                    bg-gradient-to-br
                                    from-white/[0.05]
                                    to-cyan-500/[0.03]

                                    p-4
                                    sm:p-5
                                "
                            >
                                <div className="mb-3 flex items-center gap-2">
                                    <Clock3
                                        size={16}
                                        className="text-cyan-300"
                                    />

                                    <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">
                                        Latency
                                    </p>
                                </div>

                                <p className="text-[15px] sm:text-base font-medium text-white">
                                    {routing.latency
                                        ? `${Math.round(routing.latency)} ms`
                                        : "--"}
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
export default memo(
    RoutingDetails,
    (prev, next) =>
        prev.open === next.open &&
        prev.routing === next.routing
);
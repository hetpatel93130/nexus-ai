"use client";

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

            <div className="flex items-center justify-between">

                <span className="text-sm text-zinc-300">
                    {label}
                </span>

                <span className="text-sm font-semibold text-cyan-300">
                    {value ?? "--"}
                </span>

            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/10">

                <motion.div
                    initial={{
                        width: 0,
                    }}
                    animate={{
                        width: `${score}%`,
                    }}
                    transition={{
                        duration: 0.8,
                        ease: "easeOut",
                    }}
                    className="
                        h-full
                        rounded-full
                        bg-gradient-to-r
                        from-cyan-500
                        via-cyan-300
                        to-cyan-200
                        shadow-[0_0_20px_rgba(34,211,238,.45)]
                    "
                />

            </div>

        </div>
    );
}

export default function RoutingDetails({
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
                        stiffness: 420,
                        damping: 32,
                    }}
                    className="
                        relative
                        mt-3
                        overflow-hidden
                        rounded-3xl
                        border
                        border-cyan-400/20
                        bg-gradient-to-br
                        from-cyan-500/[0.08]
                        via-[#08111E]
                        to-[#060B15]
                        backdrop-blur-3xl
                        shadow-[0_0_45px_rgba(34,211,238,.12)]
                    "
                >
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

                    <div className="space-y-7 p-6">

                        {/* Selected Model */}

                        {/* Selected Model */}
                        <div
                            className="
                                rounded-2xl
                                border
                                border-cyan-400/15
                                bg-gradient-to-br
                                from-cyan-500/[0.08]
                                via-white/[0.04]
                                to-white/[0.02]
                                p-5
                                shadow-[0_0_30px_rgba(34,211,238,.10)]
                            "
                        >
                            <div className="mb-3 flex items-center gap-2">
                                <Brain
                                    size={16}
                                    className="text-cyan-300"
                                />

                                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">
                                    Selected Model
                                </p>
                            </div>

                            <div className="flex items-center justify-between">
                                <p className="text-lg font-semibold text-white">
                                    {routing.model ?? "--"}
                                </p>

                                {routing.fallback && (
                                    <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                                        Fallback
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Scores */}
                        <div className="space-y-6">

                            <div className="flex items-center justify-between">
                                <span className="text-sm text-zinc-400">
                                    Nexus Score
                                </span>

                                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm font-semibold text-cyan-300">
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

                        {/* Provider + Latency */}
                        <div className="grid gap-5 md:grid-cols-2">

                            <div
                                className="
                                    rounded-2xl
                                    border
                                    border-cyan-400/10
                                    bg-gradient-to-br
                                    from-white/[0.05]
                                    to-cyan-500/[0.03]
                                    p-5
                                    transition-all
                                    duration-300
                                    hover:border-cyan-400/25
                                    hover:shadow-[0_0_30px_rgba(34,211,238,.12)]
                                "
                            >
                                <div className="mb-3 flex items-center gap-2">
                                    <Server
                                        size={16}
                                        className="text-cyan-300"
                                    />

                                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">
                                        Provider
                                    </p>
                                </div>

                                <p className="text-base font-medium text-white">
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
                                    p-5
                                    transition-all
                                    duration-300
                                    hover:border-cyan-400/25
                                    hover:shadow-[0_0_30px_rgba(34,211,238,.12)]
                                "
                            >
                                <div className="mb-3 flex items-center gap-2">
                                    <Clock3
                                        size={16}
                                        className="text-cyan-300"
                                    />

                                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">
                                        Latency
                                    </p>
                                </div>

                                <p className="text-base font-medium text-white">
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
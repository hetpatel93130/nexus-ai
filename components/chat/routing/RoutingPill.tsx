"use client";

import { memo } from "react";
import { motion } from "framer-motion";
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
        <motion.button
            type="button"
            onClick={onToggle}
            whileTap={{
                scale: 0.97,
            }}
            transition={{
                duration: 0.16,
            }}
            className="
                group

                mt-4

                inline-flex
                w-fit
                max-w-full

                items-center

                gap-2.5
                sm:gap-3

                rounded-2xl
                sm:rounded-full

                border
                border-cyan-400/20

                bg-cyan-500/[0.05]

                px-3.5
                py-2.5

                sm:px-4
                sm:py-2

                backdrop-blur-xl

                shadow-[0_0_20px_rgba(34,211,238,.08)]

                transition-all
                duration-300

                hover:border-cyan-300/60
                hover:bg-cyan-400/10
                hover:shadow-[0_0_45px_rgba(34,211,238,.20)]

                active:scale-[0.98]
            "
        >
            <div
                className="
                    flex

                    h-8
                    w-8

                    shrink-0

                    items-center
                    justify-center

                    rounded-xl

                    bg-cyan-500/10

                    border
                    border-cyan-400/15
                "
            >
                <Brain
                    size={16}
                    className="text-cyan-300"
                />
            </div>

            <div className="min-w-0 flex-1 text-left">
                <div
                    className="
                        truncate

                        text-[10px]
                        sm:text-[11px]

                        font-medium

                        uppercase

                        tracking-[0.16em]

                        text-cyan-300/75
                    "
                >
                    Nexus Decision
                </div>

                <div
                    className="
                        truncate

                        text-[13px]
                        sm:text-sm

                        font-medium

                        text-white
                    "
                >
                    {model}
                </div>
            </div>

            <motion.div
                animate={{
                    rotate: expanded ? 180 : 0,
                }}
                transition={{
                    duration: 0.22,
                }}
                className="shrink-0"
            >
                <ChevronDown
                    size={16}
                    className="text-cyan-300"
                />
            </motion.div>
        </motion.button>
    );
}

export default memo(RoutingPill);
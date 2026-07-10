"use client";

import { motion } from "framer-motion";

export default function VersionBadge() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.45,
                delay: 0.15,
            }}
            className="mt-4 flex justify-center"
        >
            <motion.div
                whileHover={{
                    y: -1,
                    scale: 1.02,
                }}
                transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                }}
                className="
        group
        relative
        inline-flex
        items-center
        gap-2.5
        overflow-hidden
        rounded-full

        border
        border-cyan-400/10

        bg-white/[0.045]

        px-4
        py-2

        backdrop-blur-2xl

        shadow-[0_8px_30px_rgba(34,211,238,0.08)]
    "
            >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/[0.03] via-transparent to-violet-400/[0.03] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <motion.span
                    animate={{
                        opacity: [0.5, 1, 0.5],
                        scale: [1, 1.15, 1],
                    }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="relative h-1.5 w-1.5 rounded-full bg-cyan-300"
                />

                <span
                    className="
    relative
    text-[11px]
    font-semibold
    tracking-[0.12em]
    text-zinc-200
"
                >
                    Alpha
                </span>

                <div className="h-3 w-px bg-white/10" />

                <span
                    className="
    relative
    text-[11px]
    font-medium
    tracking-[0.08em]
    text-cyan-300
"
                >
                    2.0 Alpha
                </span>
            </motion.div>
        </motion.div>
    );
}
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
            <div
                className="
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        border-white/10
        bg-white/[0.035]
        px-4
        py-2
        backdrop-blur-xl
    "
            >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />

                <span
                    className="
        text-[11px]
        font-semibold
        uppercase
        tracking-[0.22em]
        text-zinc-300
    "
                >
                    ALPHA
                </span>

                <div className="h-3 w-px bg-white/10" />

                <span
                    className="
        text-[11px]
        tracking-[0.08em]
        text-zinc-500
    "
                >
                    2.0
                </span>
            </div>
        </motion.div>
    );
}
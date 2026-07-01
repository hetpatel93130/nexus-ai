"use client";

import { memo } from "react";
import { motion } from "framer-motion";

function AmbientLights() {
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            {/* Left Orb */}
            <motion.div
                className="absolute left-[-12rem] top-[12%] h-[34rem] w-[34rem] rounded-full bg-violet-500/12 blur-[140px]"
                animate={{
                    x: [0, 30, -18, 0],
                    y: [0, -24, 12, 0],
                    scale: [1, 1.08, 0.96, 1],
                }}
                transition={{
                    duration: 24,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Right Orb */}
            <motion.div
                className="absolute right-[-10rem] top-[24%] h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[130px]"
                animate={{
                    x: [0, -32, 18, 0],
                    y: [0, 22, -12, 0],
                    scale: [1, 0.95, 1.05, 1],
                }}
                transition={{
                    duration: 28,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Bottom Glow */}
            <motion.div
                className="absolute bottom-[-18rem] left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[170px]"
                animate={{
                    scale: [1, 1.06, 0.98, 1],
                    opacity: [0.35, 0.55, 0.35],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Hero Accent */}
            <motion.div
                className="absolute left-1/2 top-[8%] h-[20rem] w-[20rem] -translate-x-1/2 rounded-full bg-white/5 blur-[120px]"
                animate={{
                    opacity: [0.2, 0.4, 0.2],
                    scale: [1, 1.08, 1],
                }}
                transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
}

export default memo(AmbientLights);
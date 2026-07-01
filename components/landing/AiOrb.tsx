"use client";

import { motion } from "framer-motion";
import { NexusLogo } from "@/components/icons";

export default function AiOrb() {
    return (
        <motion.div
            animate={{
                y: [-6, 6, -6],
            }}
            transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            className="relative flex h-[480px] w-[480px] items-center justify-center"
        >
            {/* Ambient Glow */}
            <div className="absolute h-[340px] w-[340px] rounded-full bg-cyan-500/15 blur-[90px]" />

            <div className="absolute h-[260px] w-[260px] rounded-full bg-violet-500/10 blur-[70px]" />


            {/* Main Glass Circle */}
            <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-3xl shadow-[0_0_60px_rgba(34,211,238,0.18)]">
                {/* Pulse */}
                <motion.div
                    animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.45, 0.75, 0.45],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute h-40 w-40 rounded-full bg-cyan-400/20 blur-2xl"
                />

                {/* Official Logo */}
                <NexusLogo
                    variant="mark"
                    size="xl"
                    glow={false}
                    animated={false}
                    priority
                    className="relative z-10"
                />
                {/* Glass Reflection */}
                <div className="absolute left-10 top-8 h-16 w-8 rotate-[-25deg] rounded-full bg-white/20 blur-lg" />
            </div>
        </motion.div>
    );
}
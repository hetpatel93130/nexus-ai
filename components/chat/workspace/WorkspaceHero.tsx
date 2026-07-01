"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface WorkspaceHeroProps {
    compact?: boolean;
}

export default function WorkspaceHero({
    compact = false,
}: WorkspaceHeroProps) {
    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good Morning"
            : hour < 17
                ? "Good Afternoon"
                : "Good Evening";

    return (
        <motion.section
            layout
            transition={{
                layout: {
                    duration: 0.6,
                },
            }}
            className="flex flex-col items-center"
        >
            {/* Aurora Core */}

            <motion.div
                layout
                animate={{
                    scale: compact ? 0.72 : 1,
                }}
                transition={{
                    duration: 0.5,
                }}
                className="relative"
            >
                {/* Outer glow */}

                <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-3xl scale-[1.8]" />

                {/* Orb */}

                <motion.div
                    animate={{
                        scale: [1, 1.06, 1],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 3.5,
                    }}
                    className="
                        relative
                        flex
                        h-20
                        w-20
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-cyan-400/20
                        bg-gradient-to-br
                        from-cyan-400/30
                        via-sky-400/20
                        to-violet-500/20
                        backdrop-blur-3xl
                        shadow-[0_0_60px_rgba(34,211,238,0.25)]
                    "
                >
                    <Sparkles
                        className="text-cyan-200"
                        size={34}
                    />
                </motion.div>
            </motion.div>

            {/* Brand */}

            <motion.h2
                layout
                className="
                    mt-8
                    text-sm
                    font-semibold
                    tracking-[0.55em]
                    uppercase
                    text-cyan-300
                "
            >
                Nexus AI
            </motion.h2>

            {/* Greeting */}

            <motion.h1
                layout
                animate={{
                    fontSize: compact ? "2rem" : "3.6rem",
                }}
                transition={{
                    duration: 0.45,
                }}
                className="
                    mt-6
                    font-bold
                    tracking-tight
                    text-white
                    text-center
                "
            >
                {greeting}
            </motion.h1>

            {/* Tagline */}

            <motion.p
                layout
                animate={{
                    opacity: compact ? 0.7 : 1,
                }}
                transition={{
                    duration: 0.4,
                }}
                className="
                    mt-5
                    max-w-3xl
                    text-center
                    text-xl
                    leading-relaxed
                    text-zinc-400
                "
            >
                Experience Beyond Human Intelligence
            </motion.p>
        </motion.section>
    );
}
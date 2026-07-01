"use client";

import { memo } from "react";
import { motion } from "framer-motion";

import { gradients, motion as auroraMotion } from "@/lib/design";

function AuroraBackground() {
    return (
        <div
            aria-hidden
            className="absolute inset-0 overflow-hidden pointer-events-none"
        >
            {/* Base Workspace Background */}
            <div
                className="absolute inset-0"
                style={{
                    background: gradients.workspace.background,
                }}
            />

            {/* Soft Hero Glow */}
            <motion.div
                className="absolute inset-0"
                style={{
                    background: gradients.workspace.hero,
                    filter: "blur(70px)",
                }}
                animate={{
                    opacity: [0.72, 0.9, 0.72],
                    scale: [1, 1.04, 1],
                }}
                transition={{
                    duration: 14,
                    ease: "easeInOut",
                    repeat: Infinity,
                }}
            />

            {/* Ambient Layer */}
            <motion.div
                className="absolute inset-0"
                style={{
                    background: gradients.workspace.ambient,
                    filter: "blur(90px)",
                }}
                animate={{
                    opacity: [0.45, 0.62, 0.45],
                    x: [0, 18, -18, 0],
                    y: [0, -12, 12, 0],
                }}
                transition={{
                    duration: 22,
                    ease: "easeInOut",
                    repeat: Infinity,
                }}
            />

            {/* Top Fade */}
            <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black/35 to-transparent" />

            {/* Bottom Fade */}
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/45 to-transparent" />

            {/* Side Vignette */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle, transparent 58%, rgba(0,0,0,0.72) 100%)",
                }}
            />

            {/* Subtle Grain */}
            <motion.div
                className="absolute inset-0 opacity-[0.025] mix-blend-soft-light"
                style={{
                    backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")",
                    backgroundSize: "220px 220px",
                }}
                animate={{
                    opacity: [0.02, 0.03, 0.02],
                }}
                transition={{
                    duration: auroraMotion.transition.hero.duration * 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
}

export default memo(AuroraBackground);
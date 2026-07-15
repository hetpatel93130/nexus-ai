"use client";

import { memo } from "react";
import { motion } from "framer-motion";

import { NexusLogo } from "@/components/icons";

function MobileAiOrb() {
    return (
        <motion.div
            initial={{
                opacity: 0,
                scale: 0.96,
                y: 16,
            }}
            animate={{
                opacity: 1,
                scale: 1,
                y: 0,
            }}
            transition={{
                duration: 0.8,
                ease: "easeOut",
            }}
            className="
                relative
                mx-auto

                flex
                h-[300px]
                w-[300px]

                items-center
                justify-center
            "
        >
            {/* Cyan Glow */}

            <motion.div
                animate={{
                    opacity: [0.18, 0.32, 0.18],
                    scale: [1, 1.08, 1],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute

                    h-[260px]
                    w-[260px]

                    rounded-full

                    bg-cyan-400/18

                    blur-[110px]
                "
            />

            {/* Violet Glow */}

            <motion.div
                animate={{
                    opacity: [0.10, 0.22, 0.10],
                    scale: [1, 1.05, 1],
                }}
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute

                    h-[210px]
                    w-[210px]

                    rounded-full

                    bg-violet-500/16

                    blur-[95px]
                "
            />

            {/* Floating Orb */}

            <motion.div
                animate={{
                    y: [-7, 7, -7],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    relative

                    flex
                    h-48
                    w-48

                    items-center
                    justify-center

                    rounded-full

                    border
                    border-white/10

                    bg-white/[0.05]

                    backdrop-blur-3xl

                    shadow-[0_0_90px_rgba(34,211,238,0.20)]
                "
            >
                <motion.div
                    animate={{
                        scale: [1, 1.08, 1],
                        opacity: [0.28, 0.52, 0.28],
                    }}
                    transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="
                        absolute

                        h-32
                        w-32

                        rounded-full

                        bg-cyan-400/25

                        blur-3xl
                    "
                />

                <NexusLogo
                    variant="mark"
                    size="xl"
                    glow={false}
                    animated={false}
                    priority
                    className="relative z-10 scale-100"
                />

                <div
                    className="
                        absolute

                        left-10
                        top-7

                        h-12
                        w-6

                        -rotate-[24deg]

                        rounded-full

                        bg-white/20

                        blur-lg
                    "
                />
            </motion.div>
        </motion.div>
    );
}

export default memo(MobileAiOrb);
"use client";

import { motion } from "framer-motion";

import { NexusLogo } from "@/components/icons";
import {
    Greeting,
    LogoFormation,
    VersionBadge,
} from "@/components/branding";

interface WorkspaceHeroProps {
    compact?: boolean;
}

export default function WorkspaceHero({
    compact = false,
}: WorkspaceHeroProps) {
    return (
        <motion.section
            layout
            transition={{
                layout: {
                    duration: 0.55,
                },
            }}
            className="
                flex
                flex-col
                items-center

                px-2
                sm:px-0
            "
        >
            {/* ================================================= */}
            {/* Premium Hero Lens */}
            {/* ================================================= */}

            <motion.div
                layout
                animate={{
                    scale: compact ? 0.76 : 1,
                    y: compact ? -10 : 0,
                }}
                transition={{
                    type: "spring",
                    stiffness: 140,
                    damping: 22,
                }}
                className="relative"
            >
                {/* Aurora */}

                <motion.div
                    animate={{
                        scale: [2, 2.08, 2],
                        opacity: [0.08, 0.13, 0.08],
                    }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="
                        absolute
                        inset-0

                        rounded-full

                        bg-cyan-400

                        blur-[46px]
sm:blur-[70px]
                        
                    "
                />

                {/* Glass */}

                <motion.div
                    whileHover={{
                        y: -2,
                        scale: 1.02,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 20,
                    }}
                    className="
                        relative

                        flex

                        h-20
                        w-20

                        sm:h-28
                        sm:w-28

                        lg:h-36
                        lg:w-36

                        items-center
                        justify-center

                        rounded-full

                        border
                        border-white/10

                        bg-white/[0.035]

                        backdrop-blur-2xl

                       shadow-[0_8px_24px_rgba(0,0,0,0.22)]
sm:shadow-[0_12px_40px_rgba(0,0,0,0.30)]
                    "
                >
                    <div
                        className="
                            absolute

                            left-3
                            top-2

                            h-4
                            w-2

                            sm:h-5

                            rotate-[-25deg]

                            rounded-full

                            bg-white/20

                            blur-md
                        "
                    />

                    <div
                        className="
                            absolute

                            right-5
                            bottom-4

                            h-2
                            w-2

                            rounded-full

                            bg-white/10

                            blur-sm
                        "
                    />

                    <LogoFormation>
                        <NexusLogo
                            variant="mark"
                            size="hero"
                            priority
                        />
                    </LogoFormation>
                </motion.div>
            </motion.div>

            {/* ================================================= */}
            {/* Brand */}
            {/* ================================================= */}

            <motion.h2
                layout
                initial={{
                    opacity: 0,
                    y: 8,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 18,
                    delay: 0.06,
                }}
                className="
                    mt-4
                    sm:mt-6
                    lg:mt-8

                    text-[11px]
                    sm:text-[13px]
                    lg:text-[15px]

                    font-semibold
                    uppercase

                    tracking-[0.45em]
                    sm:tracking-[0.60em]

                    text-cyan-300
                "
            >
                NEXUS AI
            </motion.h2>

            <div className="mt-2 sm:mt-0">
                <VersionBadge />
            </div>

            {/* Greeting */}

            <Greeting compact={compact} />

            {/* ================================================= */}
            {/* Tagline */}
            {/* ================================================= */}

            <motion.p
                layout
                initial={{
                    opacity: 0,
                    y: 8,
                }}
                animate={{
                    opacity: compact ? 0.72 : 1,
                    y: compact ? -2 : 0,
                }}
                transition={{
                    delay: 0.18,
                    duration: 0.4,
                }}
                className="
                    mt-2
                    sm:mt-4
                    lg:mt-5

                    max-w-[19rem]
sm:max-w-3xl

                    text-center

                    text-[14px]
sm:text-xl
lg:text-[23px]
                   

                    font-medium

                    leading-7
                    sm:leading-relaxed

                    text-zinc-300
                "
            >
                Experience Beyond Human Intelligence
            </motion.p>
        </motion.section>
    );
}
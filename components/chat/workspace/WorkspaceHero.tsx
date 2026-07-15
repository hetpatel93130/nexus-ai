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
            style={{
                willChange: "transform, opacity",
            }}
            layout
            transition={{
                layout: {
                    duration: 0.42,
                    ease: [0.22, 1, 0.36, 1],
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
                    scale: compact ? 0.82 : 1,
                    y: compact ? -8 : 0,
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
                        scale: [2, 2.04, 2],
                        opacity: [0.06, 0.10, 0.06],
                    }}
                    transition={{
                        duration: 12,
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
                        y: -1,
                        scale: 1.015,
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

                        backdrop-blur-3xl

                      shadow-[0_10px_32px_rgba(0,0,0,0.18)]
sm:shadow-[0_18px_56px_rgba(0,0,0,0.24)]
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
                   mt-5
sm:mt-7
lg:mt-8
                    text-[11px]
                    sm:text-[13px]
                    lg:text-[15px]

                    font-semibold
                    uppercase

                    tracking-[0.52em]
sm:tracking-[0.66em]

                    text-cyan-300
                "
            >
                NEXUS AI
            </motion.h2>

            <div className="mt-3 sm:mt-1">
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

                    text-[15px]
sm:text-[21px]
lg:text-[24px]

font-normal

leading-[1.8]
sm:leading-[1.75]
                   

                    

                    

                    text-zinc-300
                "
            >
                Experience Beyond Human Intelligence
            </motion.p>
        </motion.section>
    );
}
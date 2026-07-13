"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface FloatingSidebarTriggerProps {
    open: boolean;
    onOpen: () => void;
}

export default function FloatingSidebarTrigger({
    open,
    onOpen,
}: FloatingSidebarTriggerProps) {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{
                        opacity: 0,
                        x: -28,
                        scale: 0.94,
                    }}
                    animate={{
                        opacity: 1,
                        x: 0,
                        scale: 1,
                    }}
                    exit={{
                        opacity: 0,
                        x: -28,
                        scale: 0.94,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 30,
                        mass: 0.9,
                    }}
                    className="
                        fixed
                        left-[max(0.75rem,env(safe-area-inset-left))]
top-[max(1rem,env(safe-area-inset-top))]
sm:left-7
sm:top-1/2
sm:-translate-y-1/2
                        z-[99999]
                        
                        pointer-events-auto
                    "
                >
                    <motion.button
                        whileHover={{
                            y: -3,
                            scale: 1.02,
                        }}
                        whileTap={{
                            scale: 0.985,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 22,
                        }}
                        type="button"
                        onClick={onOpen}
                        aria-label="Open Sidebar"
                        className="
                            group
                            relative
                            isolate
                            overflow-hidden

                            flex
                            items-center
gap-2
px-3.5
py-2.5

sm:gap-4
sm:px-6
sm:py-3.5

                            rounded-2xl
sm:rounded-[26px]

                            border
                           border-cyan-300/20

                           bg-[linear-gradient(135deg,rgba(22,34,48,.72),rgba(10,18,28,.62))]

                            

                            backdrop-blur-[36px]
                            supports-[backdrop-filter]:backdrop-blur-[36px]

                            shadow-[0_20px_60px_rgba(0,0,0,.42),0_0_0_1px_rgba(255,255,255,.03)]

                            transition-all
                            duration-500

                           hover:border-cyan-300/45
                           hover:bg-cyan-400/[0.08]
                         hover:shadow-[0_28px_80px_rgba(0,0,0,.42),0_0_55px_rgba(34,211,238,.18)]
                        "
                    >
                        {/* Glass Base */}
                        <div
                            className="
                                absolute
                                inset-0
                                rounded-[15px]
sm:rounded-[24px]

                                bg-gradient-to-b
                                from-white/20
                                via-white/10
                                to-white/[0.03]
                            "
                        />

                        {/* Inner Border */}
                        <div
                            className="
                                absolute
                                inset-[1px]
                                rounded-[14px]
sm:rounded-[23px]

                                border
                                border-white/10
                            "
                        />

                        {/* Top Highlight */}
                        <div
                            className="
                                absolute
                                left-5
                                right-5
                                top-0

                                h-px

                                bg-gradient-to-r
                                from-transparent
                               via-cyan-200/90
                                to-transparent

                                opacity-80
                            "
                        />

                        {/* Ambient Glow */}
                        <div
                            className="
                                absolute
                                -left-10
                                top-1/2

                                h-24
                                w-24

                                -translate-y-1/2

                                rounded-full

                                bg-cyan-300/10

                                blur-3xl

                                opacity-0

                                transition-opacity
                                duration-500

                                group-hover:opacity-100
                            "
                        />

                        {/* Moving Reflection */}
                        <motion.div
                            aria-hidden
                            initial={{
                                x: -120,
                                rotate: 18,
                            }}
                            whileHover={{
                                x: 260,
                            }}
                            transition={{
                                duration: 0.9,
                                ease: "easeInOut",
                            }}
                            className="
                                absolute
                                top-[-40%]

                                h-[180%]
                                w-14

                                bg-gradient-to-r
                                from-transparent
                                via-white/25
                                to-transparent

                                blur-xl
                            "
                        />

                        {/* Icon */}
                        <motion.div
                            whileHover={{
                                rotate: -8,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 20,
                            }}
                            className="
    relative

    flex
    h-10
w-10

sm:h-12
sm:w-12
    items-center
    justify-center

    rounded-xl
sm:rounded-2xl

    border
    border-cyan-300/15

    bg-cyan-400/[0.06]

    shadow-inner

    transition-all
    duration-500

    group-hover:border-cyan-300/35
    group-hover:bg-cyan-400/18
    group-hover:shadow-[0_0_35px_rgba(34,211,238,.30)]
"
                        >
                            <ChevronRight
                                size={16}
                                strokeWidth={2.6}
                                className="
        transition-all
        duration-500

        group-hover:translate-x-1
        group-hover:scale-110
    "
                            />
                        </motion.div>

                        {/* Text */}
                        <div className="relative hidden items-center sm:flex">
                            <span
                                className="
            text-[15px]
sm:text-[18px]
            font-semibold

            tracking-[-0.035em]

            text-white/95

            transition-colors
            duration-300

            group-hover:text-white
        "
                            >
                                Nexus Workspace
                            </span>
                        </div>
                    </motion.button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
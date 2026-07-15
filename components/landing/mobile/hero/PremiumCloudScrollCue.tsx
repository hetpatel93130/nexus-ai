"use client";

import { motion } from "framer-motion";

export default function PremiumCloudScrollCue() {
    return (
        <section
            className="
relative

flex
flex-col
items-center
justify-center

overflow-hidden

py-6

pointer-events-none
"
        >
            {/* Cyan Atmosphere */}

            <motion.div
                animate={{
                    scale: [1, 1.04, 1],
                    x: [0, 12, -10, 0],
                    y: [0, -10, 0],
                }}
                transition={{
                    duration: 24,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
absolute

h-[380px]
w-[380px]

rounded-full

bg-cyan-400/[0.045]

blur-[180px]
"
            />

            {/* White Mist */}

            <motion.div
                animate={{
                    scale: [1, 1.03, 1],
                    x: [0, -14, 10, 0],
                    y: [0, 8, 0],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
absolute

h-[340px]
w-[340px]

rounded-full

bg-white/[0.025]

blur-[190px]
"
            />

            {/* Violet Glow */}

            <motion.div
                animate={{
                    scale: [1, 1.05, 1],
                    x: [0, 8, -10, 0],
                    y: [0, -8, 0],
                }}
                transition={{
                    duration: 28,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
absolute

h-[320px]
w-[320px]

rounded-full

bg-violet-400/[0.02]

blur-[180px]
"
            />

            {/* Floating Cue */}

            <motion.div
                animate={{
                    y: [0, 6, 0],
                }}
                transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
relative
z-10

flex
flex-col
items-center
"
            >
                <div
                    className="
text-cyan-300/85

text-[34px]

leading-none
"
                >
                    ↓
                </div>

                <p
                    className="
mt-5

text-[14px]

font-medium

uppercase

tracking-[0.22em]

text-white/55
"
                >
                    Scroll to explore
                </p>

                <p
                    className="
mt-2

text-[22px]

font-semibold

tracking-[-0.02em]

text-white/90
"
                >
                    Discover Features
                </p>
            </motion.div>
        </section>
    );
}
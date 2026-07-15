"use client";

import { memo } from "react";
import { motion } from "framer-motion";

function MobileHeroBackground() {
    return (
        <>
            {/* Cyan Glow */}

            <motion.div
                animate={{
                    opacity: [0.22, 0.34, 0.22],
                    scale: [1, 1.06, 1],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute

                    left-1/2
                    top-20

                    h-[320px]
                    w-[320px]

                    -translate-x-1/2

                    rounded-full

                    bg-cyan-500/20

                    blur-[120px]
                "
            />

            {/* Violet Glow */}

            <motion.div
                animate={{
                    opacity: [0.18, 0.28, 0.18],
                    scale: [1, 1.04, 1],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute

                    right-[-60px]
                    top-52

                    h-[220px]
                    w-[220px]

                    rounded-full

                    bg-violet-500/20

                    blur-[110px]
                "
            />
        </>
    );
}

export default memo(MobileHeroBackground);
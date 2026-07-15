"use client";

import { memo } from "react";
import { motion } from "framer-motion";

function MobileHeroDescription() {
    return (
        <motion.p
            initial={{
                opacity: 0,
                y: 14,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.7,
                delay: 0.18,
                ease: "easeOut",
            }}
            className="
                mx-auto

                mb-12

                max-w-[21rem]

                text-center

                text-[16px]

                leading-[1.9]

                tracking-[-0.02em]

                text-white/70
            "
        >
            Nexus AI brings conversations, creativity,
            coding, research, learning, and productivity
            together in one beautifully crafted AI
            experience.
        </motion.p>
    );
}

export default memo(MobileHeroDescription);
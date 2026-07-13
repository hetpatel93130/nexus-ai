"use client";

import { motion } from "framer-motion";

export default function StreamingCursor() {
    return (
        <motion.span
            aria-hidden="true"
            animate={{
                opacity: [0.25, 1, 0.25],
                scale: [0.96, 1.04, 0.96],
            }}
            transition={{
                duration: 1.1,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            className="
                ml-0.5
                inline-block

                select-none

                align-baseline

                text-cyan-300/90

                text-[17px]
                sm:text-[18px]

                leading-none
            "
        >
            ▍
        </motion.span>
    );
}
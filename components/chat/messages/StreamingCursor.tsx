"use client";

import { memo } from "react";
import { motion } from "framer-motion";

function StreamingCursor() {
    return (
        <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
                opacity: [0.35, 1, 0.35],
                scale: [0.98, 1.03, 0.98],
            }}
            transition={{
                duration: 1.4,
                repeat: Infinity,
                repeatType: "loop",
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

                will-change-transform

                [transform:translateZ(0)]
                [backface-visibility:hidden]
            "
        >
            ▍
        </motion.span>
    );
}

export default memo(StreamingCursor);
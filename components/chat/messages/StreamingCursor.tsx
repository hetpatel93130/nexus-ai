"use client";

import { motion } from "framer-motion";

export default function StreamingCursor() {
    return (
        <motion.span
            animate={{
                opacity: [1, 0.2, 1],
            }}
            transition={{
                duration: 0.9,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            className="ml-1 inline-block font-semibold text-cyan-300"
        >
            ▍
        </motion.span>
    );
}
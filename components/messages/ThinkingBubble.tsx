"use client";

import { motion } from "framer-motion";

export default function ThinkingBubble() {
    return (
        <div className="flex items-center gap-3 py-1">
            <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((index) => (
                    <motion.div
                        key={index}
                        className="h-2 w-2 rounded-full bg-cyan-300"
                        animate={{
                            opacity: [0.3, 1, 0.3],
                            scale: [0.8, 1.15, 0.8],
                            y: [0, -2, 0],
                        }}
                        transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            delay: index * 0.18,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <motion.span
                className="text-sm text-zinc-400"
                animate={{
                    opacity: [0.6, 1, 0.6],
                }}
                transition={{
                    duration: 1.4,
                    repeat: Infinity,
                }}
            >
                Nexus is thinking...
            </motion.span>
        </div>
    );
}
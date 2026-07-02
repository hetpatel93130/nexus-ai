"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const placeholders = [
    "Research anything...",
    "Build an application...",
    "Explain a complex topic...",
    "Generate stunning UI...",
    "Debug my code...",
    "Analyze documents...",
    "Think step by step...",
    "Upload files or images...",
];

interface AnimatedPlaceholderProps {
    active: boolean;
}

export default function AnimatedPlaceholder({
    active,
}: AnimatedPlaceholderProps) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (!active) return;

        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % placeholders.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [active]);

    return (
        <AnimatePresence mode="wait">
            <motion.span
                key={index}
                initial={{
                    opacity: 0,
                    y: 8,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                exit={{
                    opacity: 0,
                    y: -8,
                }}
                transition={{
                    duration: 0.25,
                }}
                className="
                    absolute
                    left-0
                    top-1
                    pointer-events-none
                    text-xl
                    md:text-2xl
                    font-normal
                    text-zinc-500
                "
            >
                {placeholders[index]}
            </motion.span>
        </AnimatePresence>
    );
}
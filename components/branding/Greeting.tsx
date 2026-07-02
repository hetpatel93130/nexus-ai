"use client";

import { motion } from "framer-motion";

interface GreetingProps {
    compact?: boolean;
}

export default function Greeting({
    compact = false,
}: GreetingProps) {
    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good Morning"
            : hour < 17
                ? "Good Afternoon"
                : "Good Evening";

    return (
        <motion.h1
            layout
            initial={{
                opacity: 0,
                y: 14,
            }}
            animate={{
                opacity: 1,
                y: 0,
                fontSize: compact ? "2rem" : "3.6rem",
            }}
            transition={{
                duration: 0.45,
            }}
            className="
                mt-6
                text-center
                font-bold
                tracking-tight
                text-white
            "
        >
            {greeting}
        </motion.h1>
    );
}
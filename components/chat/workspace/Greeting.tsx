"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const words = [
    "Research",
    "Create",
    "Think",
    "Discover",
    "Build",
    "Innovate",
];

export default function Greeting() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, 2200);

        return () => clearInterval(timer);
    }, []);

    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good Morning"
            : hour < 17
                ? "Good Afternoon"
                : "Good Evening";

    return (
        <div className="text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 shadow-[0_0_40px_rgba(34,211,238,0.18)]"
            >
                <Sparkles
                    size={30}
                    className="text-cyan-300"
                />
            </motion.div>

            <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-6 text-sm font-semibold tracking-[0.45em] text-cyan-300 uppercase"
            >
                NEXUS AI
            </motion.h2>

            <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-5 text-5xl font-bold tracking-tight text-white md:text-6xl"
            >
                {greeting}
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-zinc-400"
            >
                Experience Beyond Human Intelligence
            </motion.p>

            <div className="mt-10 flex items-center justify-center gap-3 text-lg">
                <AnimatePresence mode="wait">
                    <motion.span
                        key={words[index]}
                        initial={{
                            opacity: 0,
                            y: 12,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            y: -12,
                        }}
                        transition={{
                            duration: 0.35,
                        }}
                        className="font-semibold text-cyan-300"
                    >
                        {words[index]}
                    </motion.span>
                </AnimatePresence>

                <span className="text-zinc-500">
                    with Nexus AI
                </span>
            </div>
        </div>
    );
}
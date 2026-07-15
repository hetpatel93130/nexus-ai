"use client";
import {
    memo,
    useEffect,
    useState,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, Sparkles, Cpu, Wand2 } from "lucide-react";

const stages = [
    { icon: BrainCircuit, title: "Analyzing your request" },
    { icon: Cpu, title: "Comparing AI models" },
    { icon: Sparkles, title: "Selecting best response strategy" },
    { icon: Wand2, title: "Generating response" },
];

function ThinkingBubble() {
    const [stage, setStage] = useState(0);

    useEffect(() => {
        const interval = window.setInterval(() => {
            setStage((prev) => (prev + 1) % stages.length);
        }, 1400);

        return () => clearInterval(interval);
    }, []);

    const CurrentIcon = stages[stage].icon;

    return (
        <div className="relative overflow-hidden rounded-[22px] sm:rounded-3xl border border-cyan-400/15 bg-gradient-to-br from-cyan-500/10 via-white/5 to-violet-500/10 p-4 sm:p-5 backdrop-blur-2xl shadow-[0_10px_34px_rgba(0,0,0,0.16)] [transform:translateZ(0)] [backface-visibility:hidden] transition-[border-color,box-shadow] duration-300">

            {/* Glow background pulse */}
            <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.15),transparent_60%)]" />

            <div className="relative flex items-center gap-3
sm:gap-4">

                {/* Rotating Icon */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.03, 1],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 18,
                        ease: "linear",
                    }}
                    className="flex h-10 w-10
sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 backdrop-blur-xl border border-cyan-400/15"
                >
                    <CurrentIcon className="h-4 w-4
sm:h-5 sm:w-5" />
                </motion.div>

                {/* Text */}
                <div className="flex-1">

                    <AnimatePresence mode="wait">
                        <motion.p
                            key={stage}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 24,
                            }}
                            className="
text-[14px]
sm:text-[15px]
font-medium
text-white
"
                        >
                            {stages[stage].title}
                        </motion.p>
                    </AnimatePresence>

                    {/* Subtle AI thinking dots */}
                    <div className="mt-3 flex gap-2">
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="h-1.5 w-1.5
sm:h-2 sm:w-2 rounded-full bg-cyan-300"
                                animate={{
                                    scale: [1, 1.35, 1],
                                    opacity: [0.3, 1, 0.3],
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 1.5,
                                    delay: i * 0.2,
                                }}
                            />
                        ))}
                    </div>

                </div>
            </div>

            {/* Progress Bar */}
            <div className="relative mt-4
sm:mt-5 h-[3px] overflow-hidden rounded-full bg-white/10">

                <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                        repeat: Infinity,
                        duration: 2,
                        ease: "linear",
                    }}
                />

            </div>

        </div>
    );
}
export default memo(ThinkingBubble);
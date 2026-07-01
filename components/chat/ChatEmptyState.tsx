"use client";

import { motion } from "framer-motion";
import {
    Code2,
    FileText,
    Image,
    Lightbulb,
    Sparkles,
} from "lucide-react";

const suggestions = [
    {
        icon: Lightbulb,
        title: "Brainstorm",
        description: "Generate ideas, strategies and creative solutions.",
    },
    {
        icon: Code2,
        title: "Build",
        description: "Write code, debug projects and architect systems.",
    },
    {
        icon: FileText,
        title: "Write",
        description: "Create documents, emails, reports and articles.",
    },
    {
        icon: Image,
        title: "Create",
        description: "Design images, concepts and visual content.",
    },
];

export default function ChatEmptyState() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto flex h-full w-full max-w-6xl flex-col items-center justify-center px-6"
        >
            <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{
                    duration: 0.5,
                    delay: 0.1,
                }}
                className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10"
            >
                <Sparkles
                    size={30}
                    className="text-cyan-300"
                />
            </motion.div>

            <h1 className="text-center text-5xl font-semibold tracking-tight text-white">
                Welcome to Nexus AI
            </h1>

            <p className="mt-5 max-w-2xl text-center text-lg leading-8 text-zinc-400">
                Designed for Human Intelligence.
                Ask questions, build software, create content,
                analyze information, or explore new ideas—
                all in one calm workspace.
            </p>

            <div className="mt-14 grid w-full max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
                {suggestions.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.title}
                            className="
                                group
                                rounded-2xl
                                border
                                border-white/10
                                bg-white/[0.03]
                                p-6
                                text-left
                                transition-all
                                duration-300
                                hover:border-cyan-400/30
                                hover:bg-white/[0.05]
                                hover:-translate-y-1
                            "
                        >
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10">
                                <Icon
                                    size={22}
                                    className="text-cyan-300"
                                />
                            </div>

                            <h3 className="text-lg font-semibold text-white">
                                {item.title}
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-zinc-400">
                                {item.description}
                            </p>
                        </button>
                    );
                })}
            </div>
        </motion.div>
    );
}
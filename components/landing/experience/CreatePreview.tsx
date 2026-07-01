"use client";

import { motion } from "framer-motion";
import { ImageIcon, Sparkles } from "lucide-react";

export default function CreatePreview() {
    return (
        <div className="space-y-8">
            {/* Prompt */}

            <div>
                <p className="mb-2 text-sm font-medium text-cyan-300">
                    You
                </p>

                <div className="inline-flex rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-5 py-3 text-white">
                    Create a futuristic floating city at sunset.
                </div>
            </div>

            {/* Nexus */}

            <div>
                <div className="mb-4 flex items-center gap-2">
                    <Sparkles
                        size={18}
                        className="text-cyan-300"
                    />

                    <span className="text-sm font-medium text-cyan-300">
                        Nexus
                    </span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-6">

                    {/* Image Placeholder */}

                    <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#111827]">

                        <motion.div
                            animate={{
                                opacity: [0.25, 0.5, 0.25],
                                scale: [1, 1.03, 1],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                            }}
                            className="absolute h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl"
                        />

                        <ImageIcon
                            size={54}
                            className="relative z-10 text-white/30"
                        />
                    </div>

                    {/* Progress */}

                    <div className="mt-6">

                        <div className="mb-2 flex justify-between text-sm text-white/60">

                            <span>Generating artwork...</span>

                            <span>92%</span>

                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-white/10">

                            <motion.div
                                initial={{
                                    width: "0%",
                                }}
                                animate={{
                                    width: "92%",
                                }}
                                transition={{
                                    duration: 1.6,
                                }}
                                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400"
                            />

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}
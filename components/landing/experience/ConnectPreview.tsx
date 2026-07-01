"use client";

import { motion } from "framer-motion";
import { Mic } from "lucide-react";

const bars = [18, 36, 24, 44, 28, 40, 22, 34, 18];

export default function ConnectPreview() {
    return (
        <div className="space-y-8">
            {/* User */}

            <div>
                <p className="mb-2 text-sm font-medium text-cyan-300">
                    You
                </p>

                <div className="inline-flex rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-5 py-3 text-white">
                    Start a natural voice conversation.
                </div>
            </div>

            {/* AI */}

            <div>
                <div className="mb-4 flex items-center gap-2">
                    <Mic
                        size={18}
                        className="text-cyan-300"
                    />

                    <span className="text-sm font-medium text-cyan-300">
                        Nexus
                    </span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-8">

                    <div className="flex flex-col items-center">

                        <motion.div
                            animate={{
                                scale: [1, 1.08, 1],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-500/10"
                        >
                            <Mic
                                size={34}
                                className="text-cyan-300"
                            />
                        </motion.div>

                        <div className="flex h-14 items-end gap-1">

                            {bars.map((height, index) => (
                                <motion.div
                                    key={index}
                                    animate={{
                                        height: [
                                            height,
                                            height + 12,
                                            height,
                                        ],
                                    }}
                                    transition={{
                                        duration: 1.1,
                                        repeat: Infinity,
                                        delay: index * 0.08,
                                    }}
                                    className="w-2 rounded-full bg-gradient-to-t from-cyan-500 via-blue-400 to-violet-400"
                                    style={{
                                        height,
                                    }}
                                />
                            ))}

                        </div>

                        <p className="mt-8 text-white/60">
                            Listening for your voice...
                        </p>

                    </div>

                </div>

            </div>
        </div>
    );
}
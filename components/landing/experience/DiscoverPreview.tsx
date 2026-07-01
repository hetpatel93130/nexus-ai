"use client";

import { motion } from "framer-motion";
import { CheckCircle2, FileText } from "lucide-react";

const insights = [
    "Executive Summary",
    "Key Findings",
    "Important References",
    "Actionable Insights",
];

export default function DiscoverPreview() {
    return (
        <div className="space-y-8">
            {/* Prompt */}

            <div>
                <p className="mb-2 text-sm font-medium text-cyan-300">
                    You
                </p>

                <div className="inline-flex rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-5 py-3 text-white">
                    Summarize this 42-page research paper.
                </div>
            </div>

            {/* AI */}

            <div>
                <div className="mb-4 flex items-center gap-2">
                    <FileText
                        size={18}
                        className="text-cyan-300"
                    />

                    <span className="text-sm font-medium text-cyan-300">
                        Nexus
                    </span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-6">

                    <div className="mb-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4">

                        <div>

                            <p className="font-medium text-white">
                                Artificial_Intelligence_Research.pdf
                            </p>

                            <p className="text-sm text-white/50">
                                42 Pages
                            </p>

                        </div>

                        <FileText className="text-cyan-300" />

                    </div>

                    <div className="space-y-4">

                        {insights.map((item, index) => (
                            <motion.div
                                key={item}
                                initial={{
                                    opacity: 0,
                                    x: -8,
                                }}
                                animate={{
                                    opacity: 1,
                                    x: 0,
                                }}
                                transition={{
                                    delay: index * 0.08,
                                }}
                                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3"
                            >
                                <CheckCircle2
                                    size={18}
                                    className="text-emerald-400"
                                />

                                <span className="text-white/80">
                                    {item}
                                </span>

                            </motion.div>
                        ))}

                    </div>

                </div>

            </div>
        </div>
    );
}
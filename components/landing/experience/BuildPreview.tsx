"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Code2 } from "lucide-react";

const code = [
    "export default function Dashboard() {",
    "  return (",
    "    <main className=\"min-h-screen\">",
    "      <Sidebar />",
    "      <Navbar />",
    "      <Analytics />",
    "    </main>",
    "  );",
    "}",
];

export default function BuildPreview() {
    return (
        <div className="space-y-8">
            {/* Prompt */}

            <div>
                <p className="mb-2 text-sm font-medium text-cyan-300">
                    You
                </p>

                <div className="inline-flex rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-5 py-3 text-white">
                    Build a modern analytics dashboard.
                </div>
            </div>

            {/* AI */}

            <div>
                <div className="mb-4 flex items-center gap-2">
                    <Code2
                        size={18}
                        className="text-cyan-300"
                    />

                    <span className="text-sm font-medium text-cyan-300">
                        Nexus
                    </span>

                    <div className="ml-auto flex items-center gap-2 text-xs text-emerald-400">
                        <CheckCircle2 size={14} />

                        Complete
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1220]">
                    <div className="border-b border-white/10 px-4 py-3 text-xs text-white/50">
                        dashboard.tsx
                    </div>

                    <pre className="overflow-x-auto p-5 text-sm leading-8 text-white/80">
                        {code.map((line, index) => (
                            <motion.div
                                key={index}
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
                                className="font-mono"
                            >
                                {line}
                            </motion.div>
                        ))}
                    </pre>
                </div>
            </div>
        </div>
    );
}
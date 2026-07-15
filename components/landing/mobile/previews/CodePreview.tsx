"use client";

import { memo } from "react";
import { Code2 } from "lucide-react";

function CodePreview() {
    return (
        <div
            className="
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-[#0A1220]
                backdrop-blur-3xl
            "
        >
            <div
                className="
                    flex
                    items-center
                    justify-between

                    border-b
                    border-white/10

                    px-5
                    py-4
                "
            >
                <div className="flex items-center gap-3">
                    <Code2
                        size={18}
                        className="text-cyan-300"
                    />

                    <span className="text-sm font-medium text-white/90">
                        app.tsx
                    </span>
                </div>

                <span className="text-xs text-emerald-400">
                    ● Live
                </span>
            </div>

            <div
                className="
                    space-y-2

                    p-5

                    font-mono

                    text-[13px]
                "
            >
                <div className="text-violet-300">
                    export default function
                </div>

                <div className="text-white">
                    App() {"{"}
                </div>

                <div className="pl-5 text-cyan-300">
                    const ai = new NexusAI();
                </div>

                <div className="pl-5 text-white/80">
                    await ai.generate();
                </div>

                <div className="pl-5 text-emerald-400">
                    ✓ Generated in 1.3s
                </div>

                <div className="text-white">
                    {"}"}
                </div>
            </div>
        </div>
    );
}

export default memo(CodePreview);
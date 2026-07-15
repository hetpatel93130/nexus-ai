"use client";

import { memo } from "react";
import { Search, CheckCircle2 } from "lucide-react";

function ResearchPreview() {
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
                    <Search
                        size={18}
                        className="text-cyan-300"
                    />

                    <span className="text-sm font-medium text-white/90">
                        Deep Research
                    </span>
                </div>

                <span className="text-xs text-emerald-400">
                    Complete
                </span>
            </div>

            <div className="space-y-4 p-5">
                <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-white/80">
                        AI Market Analysis 2026
                    </p>
                </div>

                <div className="space-y-3">
                    {[
                        "18 trusted sources",
                        "6 minute summary",
                        "Timeline included",
                        "Citations verified",
                    ].map((item) => (
                        <div
                            key={item}
                            className="flex items-center gap-3"
                        >
                            <CheckCircle2
                                size={16}
                                className="text-emerald-400"
                            />

                            <span className="text-sm text-white/75">
                                {item}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default memo(ResearchPreview);
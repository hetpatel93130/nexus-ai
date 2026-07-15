"use client";

import { memo } from "react";
import { Sparkles } from "lucide-react";

function ChatPreview() {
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
                    <div className="h-2.5 w-2.5 rounded-full bg-cyan-400" />

                    <span className="text-sm font-medium text-white/90">
                        Nexus AI
                    </span>
                </div>

                <Sparkles
                    size={18}
                    className="text-cyan-300"
                />
            </div>

            <div className="space-y-4 p-5">

                <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-white/75">
                        Explain quantum computing
                        like I'm 12 years old.
                    </p>
                </div>

                <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4">
                    <p className="text-sm leading-7 text-white/90">
                        Imagine a normal computer tries
                        one path at a time.

                        <br />
                        <br />

                        A quantum computer can explore
                        many possibilities together,
                        making some problems much
                        faster to solve.
                    </p>
                </div>

            </div>
        </div>
    );
}

export default memo(ChatPreview);
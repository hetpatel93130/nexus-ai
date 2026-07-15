"use client";

import { memo } from "react";
import { ImageIcon } from "lucide-react";

function CreatePreview() {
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
                    <ImageIcon
                        size={18}
                        className="text-cyan-300"
                    />

                    <span className="text-sm font-medium text-white/90">
                        Image Studio
                    </span>
                </div>

                <span className="text-xs text-cyan-300">
                    Creating...
                </span>
            </div>

            <div className="p-5">
                <div className="mb-4 rounded-2xl bg-white/5 p-3">
                    <p className="text-sm text-white/75">
                        Generate a futuristic AI workspace
                        with glass UI and neon lighting.
                    </p>
                </div>

                <div
                    className="
                        flex
                        aspect-[4/3]
                        items-center
                        justify-center

                        rounded-2xl

                        border
                        border-cyan-500/15

                        bg-gradient-to-br
                        from-cyan-500/10
                        via-[#111827]
                        to-violet-500/10
                    "
                >
                    <ImageIcon
                        size={40}
                        className="text-cyan-300/70"
                    />
                </div>
            </div>
        </div>
    );
}

export default memo(CreatePreview);
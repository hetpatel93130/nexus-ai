"use client";

import type { ReactNode } from "react";

interface MobileComposerShellProps {
    children: ReactNode;
}

export default function MobileComposerShell({
    children,
}: MobileComposerShellProps) {
    return (
        <div
            className="
                fixed
                inset-x-0
                bottom-0
                z-40

                px-3
                pb-[max(12px,env(safe-area-inset-bottom))]
                pt-2

                pointer-events-none
            "
        >
            <div
                className="
                    pointer-events-auto

                    mx-auto
                    max-w-3xl

                    rounded-[26px]

                    border
                    border-white/10

                    bg-[#101522]/90

                    backdrop-blur-xl

                    shadow-[0_-8px_30px_rgba(0,0,0,0.30)]
                "
            >
                {children}
            </div>
        </div>
    );
}
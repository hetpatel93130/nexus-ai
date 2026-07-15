"use client";

import { memo, type ReactNode } from "react";

interface MobileBadgeProps {
    children: ReactNode;
}

function MobileBadge({
    children,
}: MobileBadgeProps) {
    return (
        <div
            className="
                inline-flex
                items-center
                gap-2

                rounded-full

                border
                border-cyan-400/20

                bg-cyan-500/10

                px-4
                py-2

                text-[13px]

                font-medium

                text-cyan-300
            "
        >
            {children}
        </div>
    );
}

export default memo(MobileBadge);
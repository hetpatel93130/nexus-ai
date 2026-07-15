"use client";

import { memo, type ReactNode } from "react";

interface MobileGlassCardProps {
    children: ReactNode;
    className?: string;
}

function MobileGlassCard({
    children,
    className = "",
}: MobileGlassCardProps) {
    return (
        <div
            className={`
                rounded-[28px]

                border
                border-white/10

                bg-white/[0.045]

                backdrop-blur-2xl

                shadow-[0_12px_36px_rgba(0,0,0,.22)]

                ${className}
            `}
        >
            {children}
        </div>
    );
}

export default memo(MobileGlassCard);
"use client";

import { memo, type ReactNode } from "react";

interface MobileContainerProps {
    children: ReactNode;
    className?: string;
}

function MobileContainer({
    children,
    className = "",
}: MobileContainerProps) {
    return (
        <div
            className={`
                mx-auto
                w-full
                max-w-screen-sm

                px-5

                ${className}
            `}
        >
            {children}
        </div>
    );
}

export default memo(MobileContainer);
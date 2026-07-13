"use client";

import { memo } from "react";

interface MobileInlineCodeProps {
    children: React.ReactNode;
}

function MobileInlineCode({
    children,
}: MobileInlineCodeProps) {
    return (
        <code
            className="
                rounded-lg

                border
                border-cyan-400/10

                bg-cyan-500/8

                px-1.5
                py-0.5

                font-mono

                text-[13px]

                text-cyan-200

                break-all
            "
        >
            {children}
        </code>
    );
}

export default memo(MobileInlineCode);
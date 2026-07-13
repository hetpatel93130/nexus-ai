"use client";

import { memo } from "react";

interface MobileBlockquoteProps {
    children: React.ReactNode;
}

function MobileBlockquote({
    children,
}: MobileBlockquoteProps) {
    return (
        <blockquote
            className="
                my-5

                rounded-2xl

                border-l-4
                border-cyan-400

                bg-cyan-500/6

                px-4
                py-3

                text-[15px]

                leading-7

                text-zinc-300
            "
        >
            {children}
        </blockquote>
    );
}

export default memo(MobileBlockquote);
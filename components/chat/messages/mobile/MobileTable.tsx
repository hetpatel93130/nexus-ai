"use client";

import { memo } from "react";

interface MobileTableProps {
    children: React.ReactNode;
}

function MobileTable({
    children,
}: MobileTableProps) {
    return (
        <div
            className="
                my-6

                overflow-x-auto

                rounded-2xl

                border
                border-white/10
            "
        >
            <table
                className="
                    min-w-full

                    border-collapse

                    text-[14px]
                "
            >
                {children}
            </table>
        </div>
    );
}

export default memo(MobileTable);
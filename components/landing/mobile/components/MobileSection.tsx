"use client";

import { memo, type ReactNode } from "react";

interface MobileSectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
}

function MobileSection({
    children,
    className = "",
    id,
}: MobileSectionProps) {
    return (
        <section
            id={id}
            className={`
                py-14
                ${className}
            `}
        >
            {children}
        </section>
    );
}

export default memo(MobileSection);
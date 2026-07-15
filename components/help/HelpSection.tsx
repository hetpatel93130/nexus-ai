"use client";

import { memo } from "react";

interface HelpSectionProps {
    title: string;
    children: React.ReactNode;
}

function HelpSection({
    title,
    children,
}: HelpSectionProps) {
    return (
        <section className="mb-8">
            <div className="mb-3 px-1">
                <h3
                    className="
text-[11px]

font-semibold

uppercase

tracking-[0.18em]

text-white/35
"
                >
                    {title}
                </h3>
            </div>

            <div className="space-y-3">
                {children}
            </div>
        </section>
    );
}

export default memo(
    HelpSection
);
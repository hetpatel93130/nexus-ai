"use client";

import { memo, type ReactNode } from "react";

interface MobileSectionTitleProps {
    title: ReactNode;
    subtitle?: ReactNode;
}

function MobileSectionTitle({
    title,
    subtitle,
}: MobileSectionTitleProps) {
    return (
        <div className="mb-10">
            <h2
                className="
                    text-[34px]

                    font-black

                    leading-tight

                    tracking-tight

                    text-white
                "
            >
                {title}
            </h2>

            {subtitle && (
                <p
                    className="
                        mt-4

                        text-[16px]

                        leading-8

                        text-white/60
                    "
                >
                    {subtitle}
                </p>
            )}
        </div>
    );
}

export default memo(MobileSectionTitle);
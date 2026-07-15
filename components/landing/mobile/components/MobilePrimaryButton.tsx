"use client";

import Link from "next/link";
import { memo } from "react";

interface MobilePrimaryButtonProps {
    href: string;
    children: React.ReactNode;
}

function MobilePrimaryButton({
    href,
    children,
}: MobilePrimaryButtonProps) {
    return (
        <Link
            href={href}
            className="
                group

                flex
                h-[58px]
                w-full

                items-center
                justify-center

                rounded-2xl

                bg-gradient-to-r
                from-cyan-300
                via-cyan-400
                to-sky-400

                px-6

                text-[16px]
                font-semibold

                tracking-[-0.02em]

                text-[#031017]

                shadow-[0_12px_40px_rgba(34,211,238,0.28)]

                transition-all
                duration-300

                active:scale-[0.98]
            "
        >
            {children}
        </Link>
    );
}

export default memo(MobilePrimaryButton);
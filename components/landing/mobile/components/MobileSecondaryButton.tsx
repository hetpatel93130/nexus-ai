"use client";

import Link from "next/link";
import { memo, type ButtonHTMLAttributes, type ReactNode } from "react";

interface MobileSecondaryButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    href?: string;
}

function MobileSecondaryButton({
    href,
    className = "",
    children,
    ...props
}: MobileSecondaryButtonProps) {
    const classes = `
        flex
        h-[58px]
        w-full

        items-center
        justify-center

        rounded-2xl

        border
        border-white/10

        bg-white/[0.05]

        backdrop-blur-2xl

        px-6

        text-[16px]
        font-medium

        tracking-[-0.02em]

        text-white/95

        shadow-[0_8px_24px_rgba(0,0,0,0.18)]

        transition-all
        duration-300

        active:scale-[0.98]

        ${className}
    `;
    if (href) {
        return (
            <a
                href={href}
                className={classes}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            {...props}
            className={classes}
        >
            {children}
        </button>
    );
}

export default memo(MobileSecondaryButton);
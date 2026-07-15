"use client";

import {
    memo,
    type ReactNode,
} from "react";

import { motion } from "framer-motion";

import { cn } from "@/lib/cn";

interface MobileConversationCardProps {
    active?: boolean;
    children: ReactNode;
    className?: string;
    onClick?: () => void;
}



const spring = {
    type: "spring",
    stiffness: 340,
    damping: 30,
    mass: 0.8,
} as const;

function MobileConversationCard({
    active = false,
    children,
    className,
    onClick,
}: MobileConversationCardProps) {
    return (
        <motion.div

            layout

            whileTap={{
                scale: 0.985,
            }}

            transition={spring}

            onClick={(event) => {
                const target =
                    event.target as HTMLElement;

                if (
                    target.closest("button") ||
                    target.closest("input") ||
                    target.closest("textarea") ||
                    target.closest("[data-ignore-card-click]")
                ) {
                    return;
                }

                onClick?.();
            }}

            className={cn(
                `
group

relative

w-full

overflow-hidden

rounded-[22px]

border

backdrop-blur-3xl

transition-all
duration-300
`,
                active
                    ? `
border-cyan-400/20

bg-cyan-500/[0.08]

shadow-[0_10px_28px_rgba(34,211,238,.10)]
`
                    : `
border-white/[0.06]

bg-white/[0.035]
`,
                className
            )}
        >
            {/* glow */}

            <motion.div
                aria-hidden
                animate={{
                    opacity: active
                        ? 1
                        : 0,
                }}
                transition={{
                    duration: .25,
                }}
                className="
pointer-events-none

absolute
inset-0

bg-[radial-gradient(circle_at_top,rgba(34,211,238,.10),transparent_70%)]
"
            />

            {/* active line */}

            <motion.div
                animate={{
                    opacity: active
                        ? 1
                        : 0,
                }}
                transition={{
                    duration: .22,
                }}
                className="
absolute

left-0
top-4
bottom-4

w-[2px]

rounded-r-full

bg-cyan-300

shadow-[0_0_10px_rgba(34,211,238,.45)]
"
            />

            <div
                className="
relative
z-10

flex

min-h-[72px]

items-center

px-4
py-3
"
            >
                {children}
            </div>
        </motion.div>
    );
}

export default memo(
    MobileConversationCard
);
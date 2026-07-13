"use client";

import {
    memo,
    type MouseEvent,
    type ReactNode,
} from "react";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export interface MobileConversationCardProps {
    active?: boolean;
    selected?: boolean;
    disabled?: boolean;
    children: ReactNode;
    className?: string;
    onClick?: () => void;
    onContextMenu?: (
        event: MouseEvent<HTMLDivElement>
    ) => void;
}

function MobileConversationCard({
    active = false,
    selected = false,
    disabled = false,
    children,
    className,
    onClick,
    onContextMenu,
}: MobileConversationCardProps) {
    return (
        <motion.div
            role="button"
            tabIndex={0}
            whileTap={{
                scale: 0.982,
                y: 1,
            }}
            transition={{
                type: "spring",
                stiffness: 420,
                damping: 28,
            }}
            onClick={onClick}
            onContextMenu={onContextMenu}
            onKeyDown={(event) => {
                if (disabled) return;

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {
                    event.preventDefault();
                    onClick?.();
                }
            }}
            className={cn(
                `
relative
w-full
overflow-hidden

rounded-[22px]

border

transition-all
duration-200

outline-none

active:scale-[0.985]

select-none

touch-manipulation
`,
                active
                    ? `
border-cyan-400/30
bg-cyan-500/[0.12]
shadow-[0_0_24px_rgba(34,211,238,0.12)]
`
                    : `
border-white/[0.08]
bg-white/[0.035]
hover:bg-white/[0.045]
`,
                disabled &&
                "pointer-events-none opacity-50",
                className
            )}
        >
            {active && (
                <div
                    className="
absolute
left-0
top-4
bottom-4

w-[3px]

rounded-full

bg-cyan-300
"
                />
            )}

            <div
                className="
relative

flex
min-h-[68px]
items-center

px-3.5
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
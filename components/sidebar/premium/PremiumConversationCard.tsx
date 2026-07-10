"use client";

import {
    memo,
    useCallback,
    useMemo,
    type MouseEvent,
    type ReactNode,
} from "react";

import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/cn";

export interface PremiumConversationCardProps {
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

const spring = {
    type: "spring",
    stiffness: 420,
    damping: 34,
    mass: 0.85,
} as const;

function PremiumConversationCard({
    active = false,
    selected = false,
    disabled = false,
    children,
    className,
    onClick,
    onContextMenu,
}: PremiumConversationCardProps) {
    const handleContextMenu = useCallback(
        (
            event: MouseEvent<HTMLDivElement>
        ) => {
            onContextMenu?.(event);
        },
        [onContextMenu]
    );

    const stateClasses = useMemo(
        () =>
            cn(
                active
                    ? [
                        "bg-white/[0.085]",
                        "border-white/12",
                        "shadow-[0_12px_32px_rgba(0,0,0,0.16)]",
                    ]
                    : [
                        "bg-white/[0.028]",
                        "border-white/[0.055]",
                        "shadow-[0_8px_24px_rgba(0,0,0,0.08)]",
                    ],
                disabled &&
                "pointer-events-none opacity-50"
            ),
        [active, disabled]
    );

    return (
        <motion.div
            role="button"
            tabIndex={0}
            layout
            layoutRoot

            transition={spring}
            whileHover={{
                y: -1,
                scale: 1.006,
            }}
            whileTap={{
                scale: 0.992,
            }}
            onClick={() => {
                console.log("CARD CLICK");
                onClick?.();
            }}

            onKeyDown={(event) => {
                if (
                    disabled
                ) {
                    return;
                }

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {
                    event.preventDefault();
                    onClick?.();
                }
            }}
            onContextMenu={
                handleContextMenu
            }
            className={cn(
                "group relative w-full overflow-visible rounded-2xl border backdrop-blur-3xl",
                "outline-none transition-[background,border-color,box-shadow] duration-300",
                "focus-visible:ring-2 focus-visible:ring-cyan-400/25",
                stateClasses,
                className
            )}
        >
            <AnimatePresence>
                {active && (
                    <motion.div
                        layoutId="premium-sidebar-active"
                        transition={spring}
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        exit={{
                            opacity: 0,
                        }}
                        className="absolute inset-0 rounded-2xl border border-white/10"
                    />
                )}
            </AnimatePresence>

            <motion.div
                aria-hidden
                transition={{
                    duration: 0.28,
                }}
                animate={{
                    opacity: active
                        ? 1
                        : 0,
                }}
                className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top,rgba(103,232,249,0.08),transparent_68%)]"
            />

            <motion.div
                aria-hidden
                transition={{
                    duration: 0.28,
                }}
                animate={{
                    opacity:
                        active ||
                            selected
                            ? 1
                            : 0,
                }}
                className="absolute bottom-3 left-0 top-3 w-px bg-cyan-300/70"
            />

            <motion.div className="relative z-10 flex min-h-[84px] items-center px-3.5 py-3">
                {children}
            </motion.div>

            <motion.div
                aria-hidden
                initial={false}
                animate={{
                    opacity: active
                        ? 0.08
                        : 0,
                }}
                transition={{
                    duration: 0.25,
                }}
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5"
            />

            <motion.div
                aria-hidden
                initial={false}
                animate={{
                    opacity: active
                        ? 1
                        : 0,
                }}
                transition={{
                    duration: 0.28,
                }}
                className="pointer-events-none absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent"
            />
        </motion.div>
    );
}

export default memo(
    PremiumConversationCard
);
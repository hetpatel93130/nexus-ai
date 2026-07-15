"use client";

import { memo, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { cn } from "@/lib/cn";

export interface PremiumSidebarSectionProps {
    title: string;
    count?: number;
    children: ReactNode;
    action?: ReactNode;
    collapsible?: boolean;
    collapsed?: boolean;
    className?: string;
}

function PremiumSidebarSection({
    title,
    count,
    children,
    action,
    collapsible = false,
    collapsed = false,
    className,
}: PremiumSidebarSectionProps) {
    return (
        <section
            className={cn(
                "flex h-full min-h-0 w-full flex-col",
                className
            )}
        >
            <motion.div
                layout
                transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 26,
                }}
                className="mb-3 flex shrink-0 items-center justify-between px-2"
            >
                <div className="flex items-center gap-2">
                    <span
                        className={cn(
                            "text-[11px]",
                            "font-semibold",
                            "uppercase",
                            "tracking-[0.18em]",
                            "text-white/35"
                        )}
                    >
                        {title}
                    </span>

                    {typeof count === "number" && (
                        <motion.span
                            layout
                            transition={{
                                type: "spring",
                                stiffness: 320,
                                damping: 28,
                            }}
                            className={cn(
                                "flex h-5 min-w-5 items-center justify-center rounded-full",
                                "border border-white/[0.06]",
                                "bg-white/[0.04]",
                                "px-1.5",
                                "text-[10px]",
                                "font-medium",
                                "text-white/45"
                            )}
                        >
                            {count}
                        </motion.span>
                    )}
                </div>

                {action && (
                    <div className="shrink-0">
                        {action}
                    </div>
                )}
            </motion.div>

            <AnimatePresence initial={false}>
                {(!collapsible || !collapsed) && (
                    <motion.div
                        layout
                        initial={{
                            opacity: 0,
                            height: 0,
                        }}
                        animate={{
                            opacity: 1,
                            height: "auto",
                        }}
                        exit={{
                            opacity: 0,
                            height: 0,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 26,
                        }}
                        className="
flex
min-h-0
flex-1
flex-col

overflow-hidden

[transform:translateZ(0)]
"
                    >
                        {children}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}

export default memo(PremiumSidebarSection);
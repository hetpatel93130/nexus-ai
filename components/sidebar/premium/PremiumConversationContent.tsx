"use client";

import {
    memo,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ChangeEvent,
    type KeyboardEvent,
} from "react";

import { AnimatePresence, motion } from "framer-motion";
import {
    Check,
    Pencil,
} from "lucide-react";

import { cn } from "@/lib/cn";

export interface PremiumConversationContentProps {
    title: string;
    preview?: string;
    timestamp?: string;
    badge?: string;

    editing?: boolean;

    onRename?: (
        value: string
    ) => void;

    onEditingChange?: (
        editing: boolean
    ) => void;

    className?: string;
}

function PremiumConversationContent({
    title,
    preview,
    timestamp,
    badge,
    editing = false,
    onRename,
    onEditingChange,
    className,
}: PremiumConversationContentProps) {
    const inputRef =
        useRef<HTMLInputElement>(null);

    const [value, setValue] =
        useState(title);

    useEffect(() => {
        setValue(title);
    }, [title]);

    useEffect(() => {
        if (editing) {
            requestAnimationFrame(() => {
                inputRef.current?.focus();
                inputRef.current?.select();
            });
        }
    }, [editing]);

    const commit = () => {
        const next = value.trim();

        if (next.length > 0) {
            onRename?.(next);
        }

        onEditingChange?.(false);
    };

    const cancel = () => {
        setValue(title);
        onEditingChange?.(false);
    };

    const subtitle = useMemo(() => {
        if (!preview) {
            return "New conversation";
        }

        return preview;
    }, [preview]);

    const handleKeyDown = (
        event: KeyboardEvent<HTMLInputElement>
    ) => {
        if (event.key === "Enter") {
            commit();
        }

        if (event.key === "Escape") {
            cancel();
        }
    };

    const handleChange = (
        event: ChangeEvent<HTMLInputElement>
    ) => {
        setValue(event.target.value);
    };

    return (
        <div
            className={cn(
                "flex min-w-0 flex-1 items-center gap-1",
                className
            )}
        >


            <div className="min-w-0 flex-1">
                <AnimatePresence
                    mode="wait"
                >
                    {editing ? (
                        <motion.input
                            key="input"
                            ref={inputRef}
                            value={value}
                            onChange={
                                handleChange
                            }
                            onBlur={commit}
                            onKeyDown={
                                handleKeyDown
                            }
                            initial={{
                                opacity: 0,
                                y: 4,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: -4,
                            }}
                            transition={{
                                duration: 0.16,
                            }}
                            className={cn(
                                "w-full bg-transparent",
                                "border-none outline-none",
                                "text-[14px] font-semibold",
                                "text-white",
                                "placeholder:text-white/30"
                            )}
                        />
                    ) : (
                        <motion.div
                            key="title"
                            initial={{
                                opacity: 0,
                                y: 4,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: -4,
                            }}
                            transition={{
                                duration: 0.16,
                            }}
                            className="flex items-center gap-2"
                        >
                            <h3
                                className={cn(
                                    "truncate",
                                    "text-[15px]",
                                    "font-semibold",
                                    "tracking-[-0.01em]",
                                    "text-white"
                                )}
                            >
                                {title}
                            </h3>

                            {badge && (
                                <span
                                    className={cn(
                                        "rounded-full",
                                        "bg-white/[0.06]",
                                        "px-1.5 py-0.5",
                                        "text-[10px]",
                                        "font-medium",
                                        "uppercase tracking-wide",
                                        "text-white/45"
                                    )}
                                >
                                    {badge}
                                </span>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                <p
                    className={cn(
                        "mt-1.5 truncate",
                        "text-[12.5px]",
                        "leading-relaxed",
                        "text-white/45"
                    )}
                >
                    {subtitle}
                </p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-2">
                {timestamp && (
                    <span
                        className={cn(
                            "text-[11px]",
                            "font-medium",
                            "text-white/35"
                        )}
                    >
                        {timestamp}
                    </span>
                )}

                <motion.button
                    type="button"
                    whileHover={{
                        scale: 1.06,
                    }}
                    whileTap={{
                        scale: 0.95,
                    }}
                    onClick={() =>
                        editing
                            ? commit()
                            : onEditingChange?.(
                                true
                            )
                    }
                    className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-md",
                        "text-white/35",
                        "transition-colors",
                        "hover:bg-white/6",
                        "hover:text-white/70"
                    )}
                >
                    {editing ? (
                        <Check size={13} />
                    ) : (
                        <Pencil size={13} />
                    )}
                </motion.button>
            </div>
        </div>
    );
}

export default memo(
    PremiumConversationContent
);
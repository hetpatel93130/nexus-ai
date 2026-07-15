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


import { cn } from "@/lib/cn";

export interface MobileConversationContentProps {
    title: string;
    preview?: string;
    timestamp?: string;
    badge?: string;

    editing?: boolean;

    onRename?: (value: string) => void;
    onEditingChange?: (editing: boolean) => void;

    className?: string;
}

function MobileConversationContent({
    title,
    preview,
    timestamp,
    badge,
    editing = false,
    onRename,
    onEditingChange,
    className,
}: MobileConversationContentProps) {
    const inputRef =
        useRef<HTMLInputElement>(null);

    const [value, setValue] =
        useState(title);

    useEffect(() => {
        setValue(title);
    }, [title]);

    useEffect(() => {
        if (!editing) return;

        requestAnimationFrame(() => {
            inputRef.current?.focus();
            inputRef.current?.select();
        });
    }, [editing]);

    const subtitle = useMemo(() => {
        return preview || "New conversation";
    }, [preview]);

    const commit = () => {
        const next = value.trim();

        if (next.length) {
            onRename?.(next);
        }

        onEditingChange?.(false);
    };

    const cancel = () => {
        setValue(title);
        onEditingChange?.(false);
    };

    const handleChange = (
        e: ChangeEvent<HTMLInputElement>
    ) => {
        setValue(e.target.value);
    };

    const handleKeyDown = (
        e: KeyboardEvent<HTMLInputElement>
    ) => {
        if (e.key === "Enter") commit();

        if (e.key === "Escape") cancel();
    };

    return (
        <div
            className={cn(
                "flex min-w-0 flex-1 items-center gap-3",
                className
            )}
        >
            <div className="min-w-0 flex-1">
                <AnimatePresence mode="wait">
                    {editing ? (
                        <motion.input
                            key="input"
                            ref={inputRef}
                            value={value}
                            onChange={handleChange}
                            onBlur={commit}
                            onKeyDown={handleKeyDown}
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
                                duration: .16,
                            }}
                            className="
w-full

bg-transparent

text-[15px]
font-semibold

text-white

outline-none
"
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
                                duration: .16,
                            }}
                        >
                            <div className="flex items-center gap-2">
                                <h3
                                    className="
truncate

text-[15px]

font-semibold

tracking-[-0.02em]

text-white
"
                                >
                                    {title}
                                </h3>

                                {badge && (
                                    <span
                                        className="
rounded-full

bg-white/5

px-2
py-0.5

text-[10px]

text-white/50
"
                                    >
                                        {badge}
                                    </span>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <p
                    className="
mt-1

truncate

text-[12px]

text-white/45
"
                >
                    {subtitle}
                </p>
            </div>

            <div className="flex flex-col items-end gap-2">
                {timestamp && (
                    <span
                        className="
text-[11px]

text-white/35
"
                    >
                        {timestamp}
                    </span>
                )}


            </div>
        </div>
    );
}

export default memo(
    MobileConversationContent
);
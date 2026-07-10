"use client";

import {
    memo,
    useEffect,
} from "react";

import { createPortal } from "react-dom";
import {
    AnimatePresence,
    motion,
} from "framer-motion";

import { cn } from "@/lib/cn";

export interface PremiumDeleteDialogProps {
    open: boolean;
    title: string;
    onCancel: () => void;
    onConfirm: () => void;
    className?: string;
}

function PremiumDeleteDialog({
    open,
    title,
    onCancel,
    onConfirm,
    className,
}: PremiumDeleteDialogProps) {
    useEffect(() => {
        if (!open) return;

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow =
            "hidden";

        const handleKeyDown = (
            event: KeyboardEvent
        ) => {
            if (
                event.key ===
                "Escape"
            ) {
                onCancel();
            }
        };

        document.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            document.body.style.overflow =
                previousOverflow;

            document.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    }, [open, onCancel]);

    if (
        typeof document ===
        "undefined"
    ) {
        return null;
    }

    return createPortal(
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        exit={{
                            opacity: 0,
                        }}
                        transition={{
                            duration: 0.18,
                        }}
                        onClick={
                            onCancel
                        }
                        className="fixed inset-0 z-[9998] bg-black/55 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.96,
                            y: 14,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.96,
                            y: 14,
                        }}
                        transition={{
                            duration: 0.16,
                        }}
                        className={cn(
                            "fixed left-1/2 top-1/2 z-[9999]",
                            "-translate-x-1/2 -translate-y-1/2",
                            "w-[380px] max-w-[calc(100vw-32px)]",
                            "overflow-hidden rounded-3xl",
                            "border border-white/10",
                            "bg-[#0B0B0D]/95",
                            "backdrop-blur-3xl",
                            "shadow-[0_32px_120px_rgba(0,0,0,0.55)]",
                            className
                        )}
                    >
                        <div className="px-7 pt-7">
                            <h2 className="text-lg font-semibold text-white">
                                Delete conversation?
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-white/60">
                                <span className="font-medium text-white/85">
                                    "{title}"
                                </span>
                                <br />
                                This action cannot
                                be undone.
                            </p>
                        </div>

                        <div className="mt-8 flex justify-end gap-3 border-t border-white/5 px-7 py-5">
                            <button
                                type="button"
                                onClick={
                                    onCancel
                                }
                                className="rounded-xl border border-white/10 px-4 py-2 text-sm text-white/70 transition hover:bg-white/5"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={
                                    onConfirm
                                }
                                className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-400"
                            >
                                Delete
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>,
        document.body
    );
}

export default memo(
    PremiumDeleteDialog
);
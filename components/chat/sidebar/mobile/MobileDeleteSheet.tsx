"use client";

import { memo } from "react";

import {
    AnimatePresence,
    motion,
} from "framer-motion";

interface MobileDeleteSheetProps {
    open: boolean;

    title: string;

    onCancel: () => void;

    onConfirm: () => void;
}

function MobileDeleteSheet({
    open,
    title,
    onCancel,
    onConfirm,
}: MobileDeleteSheetProps) {
    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}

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
                        onClick={onCancel}
                        className="
fixed
inset-0

z-[300]

bg-black/55

backdrop-blur-sm
"
                    />

                    {/* Bottom Sheet */}

                    <motion.div
                        initial={{
                            y: "100%",
                        }}
                        animate={{
                            y: 0,
                        }}
                        exit={{
                            y: "100%",
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 340,
                            damping: 32,
                        }}
                        className="
fixed

bottom-0
left-0
right-0

z-[301]

rounded-t-[32px]

border-t
border-white/10

bg-[#090B13]

px-6
pb-[max(1.5rem,env(safe-area-inset-bottom))]
pt-5

shadow-[0_-24px_70px_rgba(0,0,0,.45)]
"
                    >
                        {/* Handle */}

                        <div className="mb-5 flex justify-center">
                            <div className="h-1.5 w-12 rounded-full bg-white/15" />
                        </div>

                        <h2 className="text-center text-lg font-semibold text-white">
                            Delete conversation?
                        </h2>

                        <p className="mt-3 text-center text-sm leading-6 text-white/55">
                            "{title}"
                        </p>

                        <p className="mt-1 text-center text-sm text-white/40">
                            This action cannot be undone.
                        </p>

                        <div className="mt-7 flex gap-3">
                            <button
                                type="button"
                                onClick={onCancel}
                                className="
flex-1

rounded-2xl

border
border-white/10

bg-white/[0.04]

py-3.5

font-medium

text-white
"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={onConfirm}
                                className="
flex-1

rounded-2xl

bg-red-500

py-3.5

font-semibold

text-white
"
                            >
                                Delete
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

export default memo(
    MobileDeleteSheet
);
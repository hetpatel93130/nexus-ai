"use client";

import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Loader2, Square } from "lucide-react";

interface SendButtonProps {
    disabled?: boolean;
    loading?: boolean;
    streaming?: boolean;
    hasValue?: boolean;
    onClick: () => void;
    onStop?: () => void;
}

function SendButton({
    disabled = false,
    loading = false,
    streaming = false,
    hasValue = false,
    onClick,
    onStop,
}: SendButtonProps) {
    const isBusy = loading || streaming;
    const isActive = hasValue && !disabled && !isBusy;

    return (
        <motion.button
            type="button"
            aria-label={isBusy ? "Stop generating" : "Send message"}
            disabled={disabled && !isBusy}
            onClick={() => {
                if (isBusy) {
                    onStop?.();
                    return;
                }

                onClick();
            }}
            whileTap={{
                scale: 0.96,
            }}
            whileHover={
                disabled || isBusy
                    ? undefined
                    : {
                        scale: 1.015,
                        y: -1,
                    }
            }
            animate={{
                boxShadow: isActive
                    ? "0 8px 28px rgba(34,211,238,0.18)"
                    : "0 0 0 rgba(34,211,238,0)",
            }}
            transition={{
                type: "spring",
                stiffness: 420,
                damping: 28,
            }}
            className={`
                relative
                flex
h-12
w-12

sm:h-12
sm:w-12
                shrink-0
                items-center
                justify-center
                overflow-hidden
                rounded-2xl
                border
                backdrop-blur-2xl
                transition-[background-color,border-color,color,box-shadow,transform]
duration-200
                focus-visible:outline-none
                focus-visible:ring-2
              focus-visible:ring-cyan-400/30
focus-visible:ring-offset-2
focus-visible:ring-offset-[#050914]

                ${isBusy
                    ? "border-red-500/20 bg-red-500/15 text-red-300 shadow-[0_8px_24px_rgba(239,68,68,0.12)] hover:bg-red-500/20"
                    : isActive
                        ? "border-cyan-300/70 bg-cyan-300 text-slate-950 shadow-[0_8px_24px_rgba(34,211,238,0.22)] hover:shadow-[0_10px_28px_rgba(34,211,238,0.28)]"
                        : disabled
                            ? "cursor-not-allowed opacity-60 border-neutral-800 bg-neutral-900 text-neutral-500"
                            : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-600 hover:bg-neutral-800/90"
                }
`}
        >
            {/* Premium Glow */}
            <motion.div
                aria-hidden
                className="absolute inset-0 rounded-2xl bg-cyan-300"
                animate={{
                    opacity: isActive ? 0.12 : 0,
                    scale: isActive ? 1 : 0.92,
                }}
                transition={{
                    duration: 0.25,
                }}
            />

            {/* Icon */}
            <div className="relative z-10 flex items-center justify-center">
                <AnimatePresence mode="wait" initial={false}>
                    {loading ? (
                        <motion.div
                            key="loading"
                            initial={{
                                opacity: 0,
                                rotate: -90,
                                scale: 0.8,
                            }}
                            animate={{
                                opacity: 1,
                                rotate: 0,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                rotate: 90,
                                scale: 0.8,
                            }}
                            transition={{
                                duration: 0.18,
                            }}
                        >
                            <Loader2
                                size={18}
                                strokeWidth={2.2}
                                className="animate-spin"
                            />
                        </motion.div>
                    ) : streaming ? (
                        <motion.div
                            key="streaming"
                            initial={{
                                opacity: 0,
                                scale: 0.8,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.8,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 28,
                            }}
                        >
                            <Square
                                size={13}
                                fill="currentColor"
                            />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="send"
                            initial={{
                                opacity: 0,
                                y: 4,
                            }}
                            animate={{
                                opacity: 1,
                                y: isActive ? -0.5 : 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: -4,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 30,
                                mass: 0.7,
                            }}
                        >
                            <ArrowUp
                                size={19}
                                strokeWidth={2.3}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.button>
    );
}

export default memo(
    SendButton,
    (prev, next) =>
        prev.disabled === next.disabled &&
        prev.loading === next.loading &&
        prev.streaming === next.streaming &&
        prev.hasValue === next.hasValue &&
        prev.onClick === next.onClick &&
        prev.onStop === next.onStop
);
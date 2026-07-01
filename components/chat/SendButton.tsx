"use client";

import { memo } from "react";
import { ArrowUp, Loader2, Square } from "lucide-react";
import { motion } from "framer-motion";

interface SendButtonProps {
    disabled?: boolean;
    loading?: boolean;
    streaming?: boolean;
    onClick: () => void;
    onStop?: () => void;
}

function SendButton({
    disabled = false,
    loading = false,
    streaming = false,
    onClick,
    onStop,
}: SendButtonProps) {
    const isBusy = loading || streaming;

    return (
        <motion.button
            whileTap={{ scale: 0.94 }}
            whileHover={{
                scale: disabled ? 1 : 1.04,
            }}
            type="button"
            disabled={disabled && !isBusy}
            onClick={() => {
                if (isBusy) {
                    onStop?.();
                    return;
                }

                onClick();
            }}
            className={`
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-2xl
                border
                transition-all
                duration-200
                backdrop-blur-xl
                ${isBusy
                    ? "border-red-500/20 bg-red-500/15 text-red-300 hover:bg-red-500/25"
                    : disabled
                        ? "cursor-not-allowed border-white/10 bg-white/5 text-zinc-500"
                        : "border-cyan-400/20 bg-cyan-500/15 text-cyan-300 hover:border-cyan-400/40 hover:bg-cyan-500/25"
                }
            `}
        >
            {loading ? (
                <Loader2
                    size={18}
                    className="animate-spin"
                />
            ) : streaming ? (
                <Square
                    size={15}
                    fill="currentColor"
                />
            ) : (
                <ArrowUp size={18} />
            )}
        </motion.button>
    );
}

export default memo(SendButton);
"use client";

import { Paperclip, ArrowUp } from "lucide-react";

interface MobileComposerActionsProps {
    disabled?: boolean;
    canSend: boolean;
    onAttach: () => void;
    onSend: () => void;
}

export default function MobileComposerActions({
    disabled,
    canSend,
    onAttach,
    onSend,
}: MobileComposerActionsProps) {
    return (
        <div
            className="
                flex
                items-center
                justify-end
                gap-2

                px-3
                pb-3
                pt-1
            "
        >
            <button
                type="button"
                disabled={disabled}
                onClick={onAttach}
                className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center

                    rounded-2xl

                    border
                    border-white/10

                    bg-white/[0.05]

                    transition-all
                    duration-200

                    active:scale-95
                "
            >
                <Paperclip
                    className="h-5 w-5 text-white/80"
                />
            </button>

            <button
                type="button"
                disabled={!canSend}
                onClick={onSend}
                className={`
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center

                    rounded-2xl

                    transition-all
                    duration-200
                    active:scale-95

                    ${canSend
                        ? "bg-cyan-400 text-black shadow-lg shadow-cyan-500/20"
                        : "bg-white/10 text-white/35"
                    }
                `}
            >
                <ArrowUp className="h-5 w-5" />
            </button>
        </div>
    );
}
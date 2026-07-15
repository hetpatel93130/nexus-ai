"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface HelpCenterSheetProps {
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

export default function HelpCenterSheet({
    open,
    onClose,
    children,
}: HelpCenterSheetProps) {
    return (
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
                            duration: 0.2,
                        }}
                        onClick={onClose}
                        className="
fixed
inset-0

z-[230]

bg-black/60

backdrop-blur-md
"
                    />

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
                            stiffness: 320,
                            damping: 34,
                        }}
                        className="
fixed

inset-x-0
bottom-0

z-[231]

flex
h-[90dvh]
flex-col

overflow-hidden

rounded-t-[34px]

border-t
border-white/10

bg-gradient-to-b
from-[#050914]
via-[#04070F]
to-[#020307]

shadow-[0_-40px_120px_rgba(0,0,0,.55)]

backdrop-blur-3xl
"
                    >
                        {/* Grabber */}

                        <div className="flex justify-center pt-3">
                            <div
                                className="
h-1.5
w-14

rounded-full

bg-white/20
"
                            />
                        </div>

                        {/* Header */}

                        <div
                            className="
flex
items-center
justify-between

px-6
py-5
"
                        >
                            <div>
                                <h2
                                    className="
text-xl

font-semibold

text-white
"
                                >
                                    Help Center
                                </h2>

                                <p
                                    className="
mt-1

text-sm

text-white/45
"
                                >
                                    Support, guides and resources
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={onClose}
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

text-white/60

transition-all
duration-200

hover:bg-white/[0.08]
"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div
                            className="
flex-1

overflow-y-auto

px-5
pb-8

[-webkit-overflow-scrolling:touch]
"
                        >
                            {children}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
"use client";

import { AnimatePresence, motion } from "framer-motion";

interface MobileSearchSheetProps {
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

export default function MobileSearchSheet({
    open,
    onClose,
    children,
}: MobileSearchSheetProps) {
    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        onClick={onClose}
                        className="
fixed
inset-0
z-[220]

bg-black/55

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

z-[221]

flex
h-[88dvh]
flex-col

overflow-hidden

rounded-t-[34px]

border-t
border-white/10

bg-gradient-to-b
from-[#050914]
via-[#04070F]
to-[#020307]

shadow-[0_-30px_100px_rgba(0,0,0,.45)]

backdrop-blur-3xl
"
                    >
                        {/* Grabber */}

                        <div className="flex justify-center pt-3 pb-2">
                            <div
                                className="
h-1.5
w-14

rounded-full

bg-white/20
"
                            />
                        </div>

                        {children}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
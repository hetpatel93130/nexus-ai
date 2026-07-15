"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import {
    HELP_CONTENT,
    type HelpTopic,
} from "./helpContent";

interface HelpInfoSheetProps {
    topic: HelpTopic | null;
    open: boolean;
    onClose: () => void;
}

export default function HelpInfoSheet({
    topic,
    open,
    onClose,
}: HelpInfoSheetProps) {
    const content =
        topic ? HELP_CONTENT[topic] : null;

    return (
        <AnimatePresence>
            {open && content && (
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
z-[240]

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

bottom-0
inset-x-0

z-[241]

flex
h-[82dvh]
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
items-start
justify-between

px-6
pt-5
pb-4
"
                        >
                            <div>
                                <h2
                                    className="
text-[24px]

font-semibold

tracking-[-0.03em]

text-white
"
                                >
                                    {content.title}
                                </h2>

                                <p
                                    className="
mt-2

text-sm

leading-6

text-white/45
"
                                >
                                    {content.subtitle}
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
                                <X size={18} />
                            </button>
                        </div>

                        {/* Content */}

                        <div
                            className="
flex-1

overflow-y-auto

px-6
pb-8

space-y-7
"
                        >
                            {content.sections.map(
                                (section) => (
                                    <div
                                        key={
                                            section.heading
                                        }
                                    >
                                        <h3
                                            className="
mb-3

text-[12px]

font-semibold

uppercase

tracking-[0.18em]

text-cyan-300
"
                                        >
                                            {
                                                section.heading
                                            }
                                        </h3>

                                        <div className="space-y-3">
                                            {section.body.map(
                                                (
                                                    item
                                                ) => (
                                                    <div
                                                        key={
                                                            item
                                                        }
                                                        className="
rounded-2xl

border
border-white/8

bg-white/[0.035]

px-4
py-3

text-sm

leading-6

text-white/75
"
                                                    >
                                                        •{" "}
                                                        {
                                                            item
                                                        }
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
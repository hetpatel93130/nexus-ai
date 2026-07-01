"use client";

import { motion, AnimatePresence } from "framer-motion";

import WorkspaceHero from "./WorkspaceHero";
import ContinueCard from "./ContinueCard";
import WorkflowGrid from "./WorkflowGrid";

import Composer from "../composer/Composer";

interface WorkspaceHomeProps {
    input: string;
    isLoading: boolean;
    hasMessages: boolean;
    onInputChange: (value: string) => void;
    onSend: () => void;
    children?: React.ReactNode;
}

export default function WorkspaceHome({
    input,
    isLoading,
    hasMessages,
    onInputChange,
    onSend,
    children,
}: WorkspaceHomeProps) {
    return (
        <main className="relative min-h-full overflow-hidden bg-gradient-to-b from-[#030712] via-[#070B17] to-black">
            {/* Aurora Background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">

                <div className="absolute left-1/2 top-20 h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

                <div className="absolute left-0 top-96 h-[380px] w-[380px] rounded-full bg-blue-500/10 blur-[160px]" />

                <div className="absolute right-0 bottom-32 h-[420px] w-[420px] rounded-full bg-violet-500/10 blur-[170px]" />

            </div>

            <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-10 pb-24">

                {/* Hero never disappears */}

                <WorkspaceHero compact={hasMessages} />

                {/* Hero Composer */}

                <motion.div
                    layout
                    transition={{
                        layout: {
                            duration: 0.55,
                        },
                    }}
                    className={hasMessages
                        ? "mt-8 w-full max-w-4xl"
                        : "mt-14 w-full max-w-4xl"}
                >
                    <Composer
                        value={input}
                        onChange={onInputChange}
                        onSend={onSend}
                        loading={isLoading}
                    />
                </motion.div>

                {/* Dynamic Content */}

                <AnimatePresence mode="wait">

                    {!hasMessages ? (

                        <motion.div
                            key="cards"
                            initial={{
                                opacity: 0,
                                y: 20,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: -20,
                            }}
                            transition={{
                                duration: 0.4,
                            }}
                            className="mt-16 w-full"
                        >
                            <ContinueCard />

                            <div className="mt-12">
                                <WorkflowGrid />
                            </div>
                        </motion.div>

                    ) : (

                        <motion.div
                            key="messages"
                            initial={{
                                opacity: 0,
                                y: 25,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.45,
                            }}
                            className="mt-12 w-full"
                        >
                            {children}
                        </motion.div>

                    )}

                </AnimatePresence>

            </div>
        </main>
    );
}
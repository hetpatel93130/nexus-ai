"use client";

import { motion } from "framer-motion";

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
                <motion.div
                    animate={{
                        opacity: hasMessages ? 0.05 : 0.1,
                        scale: hasMessages ? 0.9 : 1,
                    }}
                    transition={{ duration: 0.8 }}
                    className="absolute left-1/2 top-20 h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-cyan-500 blur-[180px]"
                />

                <motion.div
                    animate={{
                        opacity: hasMessages ? 0.04 : 0.08,
                    }}
                    transition={{ duration: 0.8 }}
                    className="absolute left-0 top-96 h-[380px] w-[380px] rounded-full bg-blue-500 blur-[160px]"
                />

                <motion.div
                    animate={{
                        opacity: hasMessages ? 0.04 : 0.08,
                    }}
                    transition={{ duration: 0.8 }}
                    className="absolute right-0 bottom-32 h-[420px] w-[420px] rounded-full bg-violet-500 blur-[170px]"
                />
            </div>

            <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-10 pb-24">

                {/* Hero */}
                <WorkspaceHero compact={hasMessages} />

                {/* Composer */}
                <motion.div
                    layout
                    transition={{
                        layout: {
                            duration: 0.55,
                        },
                    }}
                    className={
                        hasMessages
                            ? "mt-8 w-full max-w-4xl"
                            : "mt-14 w-full max-w-4xl"
                    }
                >
                    <Composer
                        value={input}
                        onChange={onInputChange}
                        onSend={onSend}
                        loading={isLoading}
                    />
                </motion.div>

                {/* Continue + Workflow (ALWAYS MOUNTED) */}
                <motion.div
                    layout
                    animate={{
                        opacity: hasMessages ? 0 : 1,
                        scale: hasMessages ? 0.98 : 1,
                        y: hasMessages ? -24 : 0,
                        height: hasMessages ? 0 : "auto",
                        marginTop: hasMessages ? 0 : 64,
                    }}
                    transition={{
                        duration: 0.45,
                        ease: "easeInOut",
                    }}
                    className="w-full overflow-hidden"
                    style={{
                        pointerEvents: hasMessages ? "none" : "auto",
                    }}
                >
                    <ContinueCard />

                    <div className="mt-12">
                        <WorkflowGrid />
                    </div>
                </motion.div>

                {/* Messages (ALWAYS MOUNTED) */}
                <motion.div
                    layout
                    animate={{
                        opacity: hasMessages ? 1 : 0,
                        y: hasMessages ? 0 : 24,
                        marginTop: hasMessages ? 48 : 0,
                    }}
                    transition={{
                        duration: 0.45,
                        ease: "easeOut",
                    }}
                    className="w-full"
                    style={{
                        pointerEvents: hasMessages ? "auto" : "none",
                    }}
                >
                    {children}
                </motion.div>
            </div>
        </main>
    );
}
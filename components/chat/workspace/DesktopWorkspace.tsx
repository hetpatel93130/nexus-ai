"use client";

import { motion } from "framer-motion";

import WorkspaceHero from "./WorkspaceHero";
import ContinueCard from "./ContinueCard";
import WorkflowGrid from "./WorkflowGrid";

interface WorkspaceHomeProps {
    hasMessages: boolean;
    children?: React.ReactNode;
}

export default function WorkspaceHome({
    hasMessages,
    children,
}: WorkspaceHomeProps) {
    return (
        <div
            className="
        relative
        min-h-full
        overflow-hidden

        [contain:layout_paint]

        isolate
    "
        >
            {/* Aurora */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{
                        opacity: hasMessages ? 0.05 : 0.1,
                        scale: hasMessages ? 0.9 : 1,
                    }}
                    transition={{
                        duration: 0.9,
                        ease: "easeOut",
                    }}
                    className="absolute left-1/2 top-20 h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-cyan-500 blur-[180px]"
                />

                <motion.div
                    animate={{
                        opacity: hasMessages ? 0.04 : 0.08,
                    }}
                    transition={{
                        duration: 0.9,
                        ease: "easeOut",
                    }}
                    className="absolute left-0 top-96 h-[380px] w-[380px] rounded-full bg-blue-500 blur-[160px]"
                />

                <motion.div
                    animate={{
                        opacity: hasMessages ? 0.04 : 0.08,
                    }}
                    transition={{
                        duration: 0.9,
                        ease: "easeOut",
                    }}
                    className="absolute right-0 bottom-32 h-[420px] w-[420px] rounded-full bg-violet-500 blur-[170px]"
                />
            </div>

            <div
                className="
        relative

        z-10

        mx-auto

        flex

        w-full

        max-w-6xl

        flex-col

        px-4

        pt-4

        sm:px-6
        sm:pt-8

        lg:px-8
        lg:pt-10
    "
            >
                <WorkspaceHero compact={hasMessages} />

                <motion.div
                    layout
                    animate={{
                        opacity: hasMessages ? 0 : 1,
                        scale: hasMessages ? 0.98 : 1,
                        y: hasMessages ? -12 : 0,
                        height: hasMessages ? 0 : "auto",
                        marginTop: hasMessages ? 8 : 24,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 150,
                        damping: 22,
                        mass: 0.85,
                    }}
                    className="overflow-hidden"
                    style={{
                        pointerEvents: hasMessages ? "none" : "auto",
                    }}
                >
                    <ContinueCard />

                    <div className="mt-6 sm:mt-10 lg:mt-12">
                        <WorkflowGrid />
                    </div>
                </motion.div>

                <motion.div
                    layout
                    animate={{
                        opacity: hasMessages ? 1 : 0,
                        scale: hasMessages ? 1 : 0.995,
                        y: hasMessages ? 0 : 16,
                        marginTop: hasMessages ? 24 : 0,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 125,
                        damping: 18,
                    }}
                    style={{
                        pointerEvents: hasMessages ? "auto" : "none",
                    }}
                >
                    {children}
                </motion.div>
            </div>
        </div>
    );
}
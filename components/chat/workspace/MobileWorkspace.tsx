"use client";

import { motion } from "framer-motion";

import ContinueCard from "./ContinueCard";
import WorkflowGrid from "./WorkflowGrid";
import WorkspaceHero from "./WorkspaceHero";

interface MobileWorkspaceProps {
    hasMessages: boolean;
    children?: React.ReactNode;
}

const CONTENT = `
relative
z-10

mx-auto
flex
flex-1
min-h-0
w-full

max-w-[390px]
sm:max-w-md

flex-col

px-3
sm:px-4

pl-[max(0.75rem,env(safe-area-inset-left))]
pr-[max(0.75rem,env(safe-area-inset-right))]
`;

const FADE = {
    initial: {
        opacity: 0,
        y: 10,
    },

    animate: {
        opacity: 1,
        y: 0,
    },

    transition: {
        duration: 0.28,
        ease: "easeOut",
    },
} as const;

export default function MobileWorkspace({
    hasMessages,
    children,
}: MobileWorkspaceProps) {
    const showContinue = false;

    if (hasMessages) {
        return (
            <div className="relative flex min-h-full flex-col overflow-x-hidden">
                <div
                    className="
                        flex-1

                        pt-[max(0.25rem,env(safe-area-inset-top))]
                        pb-[max(0.35rem,env(safe-area-inset-bottom))]

                        pl-[max(0.5rem,env(safe-area-inset-left))]
                        pr-[max(0.5rem,env(safe-area-inset-right))]
                    "
                >
                    {children}
                </div>
            </div>
        );
    }

    return (
        <div className="relative flex min-h-full flex-col overflow-hidden">
            {/* Background */}

            <div className="pointer-events-none absolute inset-0 overflow-hidden">

                <div
                    className="
                        absolute

                        left-1/2
                        top-2

                        h-44
                        w-44

                        -translate-x-1/2

                        rounded-full

                        bg-cyan-500/[0.08]

                        blur-[70px]
                    "
                />

                <div
                    className="
                        absolute

                        -left-16
                        top-60

                        h-36
                        w-36

                        rounded-full

                        bg-blue-500/[0.08]

                        blur-[60px]
                    "
                />

                <div
                    className="
                        absolute

                        -right-16
                        bottom-20

                        h-36
                        w-36

                        rounded-full

                        bg-violet-500/8

                        blur-[60px]
                    "
                />
            </div>

            {/* Content */}

            <div
                className={`
                    ${CONTENT}

                    pt-[max(1.1rem,env(safe-area-inset-top))]
                    pb-[max(0.75rem,env(safe-area-inset-bottom))]
                `}
            >
                {/* Hero */}

                <motion.div
                    {...FADE}
                >
                    <WorkspaceHero />
                </motion.div>

                {/* Workflows */}

                <motion.div
                    initial={FADE.initial}
                    animate={FADE.animate}
                    transition={{
                        ...FADE.transition,
                        delay: 0.08,
                    }}
                    className="mt-3"
                >
                    <WorkflowGrid />
                </motion.div>

                {/* Continue */}

                {showContinue && (
                    <motion.div
                        initial={FADE.initial}
                        animate={FADE.animate}
                        transition={{
                            ...FADE.transition,
                            delay: 0.14,
                        }}
                        className="mt-3"
                    >
                        <ContinueCard />
                    </motion.div>
                )}

                {/* Bottom breathing space */}

                <div className="h-5" />
            </div>
        </div>
    );
}
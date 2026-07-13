"use client";

import { motion } from "framer-motion";

import WorkspaceHero from "./WorkspaceHero";
import ContinueCard from "./ContinueCard";
import WorkflowGrid from "./WorkflowGrid";

import Composer from "../composer/Composer";

import type { ChatAttachment } from "@/types/chat";

interface EmptyWorkspaceProps {
    value: string;

    files: ChatAttachment[];

    loading: boolean;

    onChange: (value: string) => void;

    onFilesChange: (
        files: ChatAttachment[]
    ) => void;

    onSend: () => void;
}

export default function EmptyWorkspace({
    value,
    files,
    loading,
    onChange,
    onFilesChange,
    onSend,
}: EmptyWorkspaceProps) {
    return (
        <div className="relative min-h-full overflow-hidden">

            {/* ================================================= */}
            {/* Premium Aurora */}
            {/* ================================================= */}

            <div className="pointer-events-none absolute inset-0 overflow-hidden">

                <motion.div
                    animate={{
                        opacity: 0.12,
                        scale: [1, 1.05, 1],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="
                        absolute
                        left-1/2
                        top-10
                        h-[520px]
                        w-[520px]
                        -translate-x-1/2
                        rounded-full
                        bg-cyan-500
                        blur-[180px]
                    "
                />

                <div
                    className="
                        absolute
                        -left-20
                        top-72
                        h-72
                        w-72
                        rounded-full
                        bg-blue-500/10
                        blur-[140px]
                    "
                />

                <div
                    className="
                        absolute
                        -right-20
                        bottom-16
                        h-72
                        w-72
                        rounded-full
                        bg-violet-500/10
                        blur-[150px]
                    "
                />

            </div>

            {/* ================================================= */}
            {/* Content */}
            {/* ================================================= */}

            <div
                className="
                    relative
                    z-10

                    mx-auto

                    flex
                    w-full
                    max-w-5xl

                    flex-1
flex-col
justify-center

                    px-5

                    pt-6

                    pb-10

                    sm:px-6
                    sm:pt-12

                    lg:px-8
                    lg:pt-14
                "
            >

                {/* Hero */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: .45,
                    }}
                >
                    <div className="py-10 text-center text-3xl font-bold text-white">
                        Empty Workspace
                    </div>
                </motion.div>

                {/* Composer */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: .12,
                        duration: .45,
                    }}
                    className="
                        mt-8

                        mx-auto
w-full
max-w-4xl

                        lg:mt-10
                    "
                >
                    <Composer
                        value={value}
                        files={files}
                        loading={loading}
                        onChange={onChange}
                        onFilesChange={onFilesChange}
                        onSend={onSend}
                    />
                </motion.div>
                {/* Continue */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 24,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: .22,
                        duration: .45,
                    }}
                    className="
                        mt-8

                        lg:mt-10
                    "
                >
                    <ContinueCard />
                </motion.div>

                {/* Workflow */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 28,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: .30,
                        duration: .45,
                    }}
                    className="
                        mt-6

                        pb-8

                        sm:mt-8

                        lg:mt-10
                        lg:pb-10
                    "
                >
                    <WorkflowGrid />
                </motion.div>

            </div>
        </div>
    );
}
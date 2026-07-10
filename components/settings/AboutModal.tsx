"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FileText, Shield, Sparkles, X } from "lucide-react";

import NexusLogo from "@/components/icons/NexusLogo";

interface AboutModalProps {
    open: boolean;
    onClose: () => void;

    onReleaseNotes?: () => void;
    onPrivacy?: () => void;
    onTerms?: () => void;
    onLicenses?: () => void;
}

function InfoButton({
    icon,
    title,
    onClick,
}: {
    icon: React.ReactNode;
    title: string;
    onClick?: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="
                group
                flex
                w-full
                items-center
                justify-between

                rounded-2xl

                border
                border-white/10

                bg-white/[0.04]

                px-5
                py-4

                transition-all
                duration-300

                hover:border-cyan-400/25
                hover:bg-white/[0.07]
            "
        >
            <div className="flex items-center gap-3">
                <div
                    className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center

                        rounded-xl

                        border
                        border-white/10

                        bg-white/5

                        text-cyan-300
                    "
                >
                    {icon}
                </div>

                <span className="font-medium text-white">
                    {title}
                </span>
            </div>

            <ExternalLink
                size={18}
                className="
                    text-white/35
                    transition-all
                    duration-300
                    group-hover:translate-x-1
                    group-hover:text-cyan-300
                "
            />
        </button>
    );
}

export default function AboutModal({
    open,
    onClose,
    onReleaseNotes,
    onPrivacy,
    onTerms,
    onLicenses,
}: AboutModalProps) {
    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="
                            fixed
                            inset-0
                            z-[220]

                            bg-black/45

                            backdrop-blur-xl
                        "
                    />

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 24,
                            scale: 0.97,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            y: 18,
                            scale: 0.97,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 280,
                            damping: 26,
                        }}
                        className="
        fixed
        inset-0
        z-[221]

        flex
        items-center
        justify-center

        p-6
    "
                    >
                        <div
                            className="
            relative

           w-[480px]
            max-w-full

            max-h-[82vh]
overflow-hidden

            rounded-[34px]

            border
            border-white/10

            bg-[linear-gradient(180deg,#0D1322,#090D18)]

            shadow-[0_40px_120px_rgba(0,0,0,.55)]

            backdrop-blur-[40px]
        "
                        >
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,.08),transparent_60%)]" />

                            <div className="relative flex items-center justify-between border-b border-white/10 px-7 py-6">
                                <div>
                                    <h2 className="text-[24px] font-semibold tracking-[-0.04em] text-white">
                                        About Nexus
                                    </h2>

                                    <p className="mt-1 text-sm text-white/50">
                                        Intelligent AI Workspace
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {

                                        onClose();
                                    }}
                                    className="
        flex
        h-11
        w-11
        items-center
        justify-center

        rounded-2xl

        border
        border-white/10

        bg-white/5

        text-white/60

        transition-all
        duration-300

        hover:border-cyan-400/25
        hover:bg-cyan-400/10
        hover:text-white
    "
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div
                                className="
        relative

        max-h-[calc(82vh-92px)]

        overflow-y-auto

        p-8

        scrollbar-thin
        scrollbar-thumb-white/10
        scrollbar-track-transparent
    "
                            >
                                <div className="text-center">
                                    <div
                                        className="
                                        mx-auto
                                        mb-6

                                        flex
                                        h-20
w-20
                                        items-center
                                        justify-center

                                        rounded-full

                                        border
                                        border-cyan-400/20

                                        bg-cyan-500/10

                                        shadow-[0_0_45px_rgba(34,211,238,.15)]
                                    "
                                    >
                                        <NexusLogo
                                            variant="mark"
                                            size="lg"
                                            glow
                                        />
                                    </div>

                                    <h3 className="text-2xl font-semibold text-white">
                                        Nexus AI
                                    </h3>

                                    <p className="mt-2 text-cyan-300">
                                        Version 2.0 Alpha
                                    </p>

                                    <p className="mx-auto mt-6 max-w-md leading-8 text-white/60">
                                        Nexus is an intelligent AI workspace
                                        engineered to help people think,
                                        create, research, code and solve
                                        complex problems using the best AI
                                        model for every task.
                                    </p>
                                </div>

                                <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                                    <h4 className="mb-4 flex items-center gap-2 font-semibold text-white">
                                        <Sparkles
                                            size={18}
                                            className="text-cyan-300"
                                        />
                                        Highlights
                                    </h4>

                                    <div className="grid grid-cols-2 gap-3 text-sm text-white/70">
                                        <div>• Intelligent Routing</div>
                                        <div>• Streaming AI</div>
                                        <div>• Vision Support</div>
                                        <div>• Multi Provider</div>
                                        <div>• File Analysis</div>
                                        <div>• Secure Workspace</div>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-3">
                                    <InfoButton
                                        icon={<FileText size={18} />}
                                        title="Release Notes"
                                        onClick={onReleaseNotes}
                                    />

                                    <InfoButton
                                        icon={<Shield size={18} />}
                                        title="Privacy Policy"
                                        onClick={onPrivacy}
                                    />

                                    <InfoButton
                                        icon={<Shield size={18} />}
                                        title="Terms of Service"
                                        onClick={onTerms}
                                    />

                                    <InfoButton
                                        icon={<FileText size={18} />}
                                        title="Open Source Licenses"
                                        onClick={onLicenses}
                                    />
                                </div>

                                <div className="mt-6 border-t border-white/10 pt-6 text-center">
                                    <p className="text-sm text-white/45">
                                        Built by <span className="text-white">Het</span>
                                    </p>

                                    <p className="mt-2 text-xs text-white/35">
                                        © 2026 Nexus AI. All rights reserved.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
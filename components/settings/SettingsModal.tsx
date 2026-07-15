"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import {
    User2,
    Info,
    X,
} from "lucide-react";

import SettingsCard from "./SettingsCard";

interface SettingsModalProps {
    open: boolean;
    onClose: () => void;
    onAccount: () => void;
    onAbout: () => void;
}

export default function SettingsModal({
    open,
    onClose,
    onAccount,
    onAbout,
}: SettingsModalProps) {
    if (typeof document === "undefined") {
        return null;
    }

    return createPortal(
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        onClick={onClose}
                        className="
                            fixed
                            inset-0
                            z-[200]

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
        z-[201]

        flex
        items-center
        justify-center

        p-6
    "
                    >
                        <div
                            className="
            relative

            w-[520px]
            max-w-full

            overflow-hidden

            rounded-[34px]

            border
            border-white/10

            bg-[linear-gradient(180deg,#0D1322,#090D18)]

            shadow-[0_40px_120px_rgba(0,0,0,.55)]

            backdrop-blur-[40px]
        "
                        >
                            <div
                                className="
                                absolute
                                inset-0

                                bg-[radial-gradient(circle_at_top,rgba(34,211,238,.08),transparent_60%)]

                                pointer-events-none
                            "
                            />

                            <div
                                className="
                                relative

                                flex
                                items-center
                                justify-between

                                border-b
                                border-white/10

                                px-7
                                py-6
                            "
                            >
                                <div>
                                    <h2
                                        className="
                                        text-[24px]
                                        font-semibold
                                        tracking-[-0.04em]

                                        text-white
                                    "
                                    >
                                        Settings
                                    </h2>

                                    <p
                                        className="
                                        mt-1
                                        text-sm
                                        text-white/50
                                    "
                                    >
                                        Manage your Nexus workspace.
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

                            <div className="relative space-y-4 p-6">
                                <SettingsCard
                                    title="Account"
                                    description="Sign in with Google or Apple to sync your Nexus workspace."
                                    icon={<User2 size={22} />}
                                    onClick={onAccount}
                                />

                                <SettingsCard
                                    title="About Nexus"
                                    description="Version, platform information, release notes and legal."
                                    icon={<Info size={22} />}
                                    onClick={onAbout}
                                />
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>,
        document.body
    );
}
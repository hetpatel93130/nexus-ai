"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Apple, X } from "lucide-react";
import { signIn } from "next-auth/react";
import NexusLogo from "@/components/icons/NexusLogo";
import { useSession, signOut } from "next-auth/react";
import { useEffect } from "react";

function GoogleLogo() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 48 48"
            fill="none"
        >
            <path
                fill="#FFC107"
                d="M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.226 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.277 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917Z"
            />
            <path
                fill="#FF3D00"
                d="M6.306 14.691l6.571 4.819A11.963 11.963 0 0 1 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.277 4 24 4c-7.682 0-14.347 4.337-17.694 10.691Z"
            />
            <path
                fill="#4CAF50"
                d="M24 44c5.176 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.144 35.091 26.686 36 24 36c-5.204 0-9.617-3.317-11.283-7.946l-6.522 5.025C9.514 39.556 16.207 44 24 44Z"
            />
            <path
                fill="#1976D2"
                d="M43.611 20.083H42V20H24v8h11.303a12.046 12.046 0 0 1-4.084 5.57h.003l6.19 5.238C36.973 39.208 44 34 44 24c0-1.341-.138-2.65-.389-3.917Z"
            />
        </svg>
    );
}

interface AccountModalProps {
    open: boolean;
    onClose: () => void;
    onGoogle: () => void;
    onApple: () => void;
}

export default function AccountModal({
    open,
    onClose,
    onGoogle,
    onApple,
}: AccountModalProps) {
    const { data: session, status } = useSession();

    const user = session?.user;
    const isAuthenticated =
        status === "authenticated" && !!user;
    
    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[210] bg-black/45 backdrop-blur-xl"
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
        z-[211]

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
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,.08),transparent_60%)]" />

                            <div className="relative flex items-center justify-between border-b border-white/10 px-7 py-6">
                                <div>
                                    <h2 className="text-[24px] font-semibold tracking-[-0.04em] text-white">
                                        Account
                                    </h2>

                                    <p className="mt-1 text-sm text-white/50">
                                        Sign in to sync your Nexus workspace.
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

                            <div className="relative p-7">
                                <div className="mb-8 text-center">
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

                                        shadow-[0_0_35px_rgba(34,211,238,.15)]
                                    "
                                    >
                                        <NexusLogo
                                            variant="mark"
                                            size="md"
                                            glow
                                        />
                                    </div>

                                    <h3 className="text-xl font-semibold text-white">
                                        Welcome to Nexus AI
                                    </h3>

                                    <p className="mt-3 leading-7 text-white/55">
                                        Sign in to securely sync your conversations,
                                        personalize your AI workspace and continue
                                        your work seamlessly across all your devices.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    {isAuthenticated ? (
                                        <div className="space-y-5">
                                            <div
                                                className="
                    flex
                    items-center
                    gap-4

                    rounded-2xl

                    border
                    border-white/10

                    bg-white/[0.05]

                    p-5
                "
                                            >
                                                <img
                                                    src={user?.image ?? ""}
                                                    alt={user?.name ?? "User"}
                                                    className="
                        h-14
                        w-14

                        rounded-full

                        border
                        border-cyan-400/25
                    "
                                                />

                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate text-lg font-semibold text-white">
                                                        {user?.name}
                                                    </p>

                                                    <p className="truncate text-sm text-white/55">
                                                        {user?.email}
                                                    </p>

                                                    <p className="mt-1 text-xs font-medium text-cyan-300">
                                                        ✓ Google Connected
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    signOut({
                                                        callbackUrl: "/",
                                                    })
                                                }
                                                className="
                    w-full

                    rounded-2xl

                    border
                    border-red-500/20

                    bg-red-500/10

                    py-4

                    font-medium

                    text-red-300

                    transition-all
                    duration-300

                    hover:bg-red-500/20
                "
                                            >
                                                Sign Out
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    signIn("google", {
                                                        callbackUrl: "/chat",
                                                    })
                                                }
                                                className="
                    group
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-3

                    rounded-2xl

                    border
                    border-white/10

                    bg-white/[0.06]

                    py-4

                    font-medium
                    text-white

                    backdrop-blur-xl

                    transition-all
                    duration-300

                    hover:-translate-y-0.5
                    hover:border-cyan-400/25
                    hover:bg-white/[0.09]
                    hover:shadow-[0_0_35px_rgba(34,211,238,.10)]
                "
                                            >
                                                <GoogleLogo />
                                                <span>Continue with Google</span>
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    signIn("apple", {
                                                        callbackUrl: "/chat",
                                                    })
                                                }
                                                className="
                    group
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-3

                    rounded-2xl

                    border
                    border-white/10

                    bg-white/[0.06]

                    py-4

                    font-medium
                    text-white

                    backdrop-blur-xl

                    transition-all
                    duration-300

                    hover:-translate-y-0.5
                    hover:border-cyan-400/25
                    hover:bg-white/[0.09]
                    hover:shadow-[0_0_35px_rgba(34,211,238,.10)]
                "
                                            >
                                                <Apple
                                                    size={20}
                                                    strokeWidth={2.2}
                                                />

                                                <span>Continue with Apple</span>
                                            </button>
                                        </>
                                    )}
                                </div>

                                <p className="mt-8 text-center text-xs leading-6 text-white/40">
                                    By continuing, you agree to the{" "}
                                    <span className="text-cyan-300">
                                        Terms of Service
                                    </span>{" "}
                                    and{" "}
                                    <span className="text-cyan-300">
                                        Privacy Policy
                                    </span>
                                    .
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
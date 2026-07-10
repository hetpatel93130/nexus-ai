"use client";

import { motion } from "framer-motion";
import {
    ArrowRight,
    Clock3,
    Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { useWorkspaceActions } from "@/hooks/useWorkspaceActions";
import { useChatSessionContext } from "@/hooks/useChatSessionContext";
import { useComposerFocus } from "@/hooks/useComposerFocus";

export default function ContinueCard() {
    const router = useRouter();

    const { newChat } =
        useWorkspaceActions();
    const { focusComposer } =
        useComposerFocus();

    const {
        currentSession,
    } = useChatSessionContext();

    if (
        !currentSession ||
        currentSession.messages.length === 0
    ) {
        return null;
    }

    const handleContinue = () => {
        newChat();

        router.push("/chat");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                focusComposer();
            });
        });
    };
    return (
        <motion.button
            type="button"
            onClick={handleContinue}
            whileHover={{
                y: -2,
                scale: 1.01,
            }}
            whileTap={{
                scale: 0.995,
            }}
            transition={{
                type: "spring",
                stiffness: 260,
                damping: 22,
            }}
            className="group relative w-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 text-left backdrop-blur-2xl transition-colors hover:border-cyan-500/30 hover:bg-white/[0.06]"
        >
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute -left-24 bottom-0 h-44 w-44 rounded-full bg-violet-500/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            </div>

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                        <Clock3 className="h-3.5 w-3.5" />
                        Continue your work
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-2xl font-semibold tracking-tight text-white">
                            {currentSession.title}
                        </h3>

                        <p className="max-w-2xl text-sm leading-7 text-zinc-400 md:text-base">
                            Continue exactly where you left off.
                        </p>
                    </div>

                    <div className="inline-flex items-center gap-2 text-sm text-zinc-500">
                        <Sparkles className="h-4 w-4" />
                        Coming alive automatically as your workspace grows.
                    </div>
                </div>

                <motion.div
                    whileHover={{
                        x: 6,
                    }}
                    transition={{
                        duration: 0.2,
                    }}
                    className="flex h-14 w-14 items-center justify-center self-start rounded-2xl border border-white/10 bg-white/[0.05] text-zinc-300 lg:self-center"
                >
                    <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.div>
            </div>
        </motion.button>
    );
}
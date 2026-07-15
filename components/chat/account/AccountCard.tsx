"use client";

import { motion } from "framer-motion";
import { useSession } from "next-auth/react";

import NexusLogo from "@/components/icons/NexusLogo";

interface AccountCardProps {
    onClick?: () => void;
}

export default function AccountCard({
    onClick,
}: AccountCardProps) {
    const { data: session, status } =
        useSession();

    const user = session?.user;

    const isAuthenticated =
        status === "authenticated" && !!user;

    return (
        <motion.button
            layout
            type="button"
            onClick={onClick}
            className="
                mt-5
                w-full

                rounded-2xl

                border
                border-white/10

                bg-white/[0.03]

                p-4

                text-left

                transition-all
                duration-300

                hover:border-cyan-400/20
                hover:bg-white/[0.05]

                active:scale-[0.985]
            "
        >
            {isAuthenticated ? (
                <>
                    <div className="flex items-center gap-3">
                        <img
                            src={user?.image ?? ""}
                            alt={user?.name ?? "User"}
                            className="
                                h-12
                                w-12

                                rounded-full

                                border
                                border-cyan-400/25

                                object-cover
                            "
                        />

                        <div className="min-w-0 flex-1">
                            <h4 className="truncate text-sm font-semibold text-white">
                                {user?.name}
                            </h4>

                            <p className="truncate text-xs text-neutral-400">
                                {user?.email}
                            </p>
                        </div>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-3">
                        <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-emerald-400" />

                            <span className="text-xs text-emerald-300">
                                Workspace Synced
                            </span>
                        </div>

                        <p className="mt-3 text-xs text-neutral-500">
                            Version
                        </p>

                        <p className="mt-1 text-sm font-medium tracking-wide text-cyan-300">
                            v2.0 Alpha
                        </p>
                    </div>
                </>
            ) : (
                <>
                    <div className="flex items-center gap-3">
                        <NexusLogo
                            variant="mark"
                            size="sm"
                        />

                        <div>
                            <h4 className="text-sm font-semibold text-white">
                                Nexus AI
                            </h4>

                            <p className="text-xs text-neutral-400">
                                Designed for Human Intelligence
                            </p>
                        </div>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-3">
                        <p className="text-xs text-neutral-500">
                            Version
                        </p>

                        <p className="mt-1 text-sm font-medium tracking-wide text-cyan-300">
                            v2.0 Alpha
                        </p>

                        <p className="mt-2 text-xs text-neutral-500">
                            Founder • Het
                        </p>
                    </div>
                </>
            )}
        </motion.button>
    );
}
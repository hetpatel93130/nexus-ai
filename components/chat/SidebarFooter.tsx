"use client";

import { motion } from "framer-motion";
import { HelpCircle, Settings } from "lucide-react";

import NexusLogo from "@/components/icons/NexusLogo";

interface SidebarFooterProps {
    collapsed: boolean;
    onSettings?: () => void;
}

export default function SidebarFooter({
    collapsed,
    onSettings,
}: SidebarFooterProps) {
    return (
        <div className="border-t border-white/10 p-4">

            <button
                onClick={onSettings}
                className={`
                    flex
                    w-full
                    items-center
                    rounded-xl
                    transition
                    hover:bg-white/5
                    ${collapsed
                        ? "justify-center p-3"
                        : "gap-3 px-3 py-3"
                    }
                `}
            >
                <Settings
                    size={18}
                    className="text-neutral-400"
                />

                {!collapsed && (
                    <span className="text-sm text-neutral-300">
                        Settings
                    </span>
                )}
            </button>

            <button
                className={`
                    mt-2
                    flex
                    w-full
                    items-center
                    rounded-xl
                    transition
                    hover:bg-white/5
                    ${collapsed
                        ? "justify-center p-3"
                        : "gap-3 px-3 py-3"
                    }
                `}
            >
                <HelpCircle
                    size={18}
                    className="text-neutral-400"
                />

                {!collapsed && (
                    <span className="text-sm text-neutral-300">
                        Help
                    </span>
                )}
            </button>

            {!collapsed && (
                <motion.div
                    layout
                    className="
                        mt-5
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/[0.03]
                        p-4
                    "
                >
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

                        <p className="mt-1 text-sm text-neutral-300">
                            v0.1 Alpha
                        </p>

                        <p className="mt-2 text-xs text-neutral-500">
                            Founder • Het
                        </p>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
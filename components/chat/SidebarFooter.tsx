"use client";

import { motion } from "framer-motion";
import { Settings } from "lucide-react";

interface SidebarFooterProps {
    collapsed: boolean;
    onSettings?: () => void;
}

export default function SidebarFooter({
    collapsed,
    onSettings,
}: SidebarFooterProps) {
    return (
        <div className="border-t border-neutral-800 p-3">
            <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onSettings}
                aria-label="Settings"
                className={`
                    flex
                    w-full
                    items-center
                    rounded-xl
                    transition-all
                    duration-200
                    hover:bg-neutral-800
                    focus:outline-none
                    focus:ring-2
                    focus:ring-neutral-600
                    ${collapsed
                        ? "justify-center p-3"
                        : "gap-3 px-3 py-3"
                    }
                `}
            >
                <div
                    className="
                        flex
                        h-9
                        w-9
                        items-center
                        justify-center
                        rounded-lg
                        bg-neutral-800
                        text-neutral-300
                    "
                >
                    <Settings className="h-5 w-5" />
                </div>

                {!collapsed && (
                    <div className="flex flex-1 flex-col items-start overflow-hidden">
                        <span className="text-sm font-medium text-white">
                            Settings
                        </span>

                        <span className="truncate text-xs text-neutral-400">
                            Preferences & appearance
                        </span>
                    </div>
                )}
            </motion.button>
        </div>
    );
}
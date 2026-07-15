"use client";


import { HelpCircle, Settings } from "lucide-react";

import AccountCard from "@/components/chat/account/AccountCard";
interface SidebarFooterProps {
    collapsed: boolean;

    onSettings?: () => void;

    onHelp?: () => void;
}

export default function SidebarFooter({
    collapsed,
    onSettings,
    onHelp,
}: SidebarFooterProps) {

    return (
        <div className="border-t border-white/10 p-4">
            <button
                type="button"
                onClick={onSettings}
                className={`
                    group
                    flex
                    w-full
                    items-center
                    rounded-xl
                    transition-all
                    duration-300
                    hover:bg-white/5

                    ${collapsed
                        ? "justify-center p-3"
                        : "gap-3 px-3 py-3"
                    }
                `}
            >
                <Settings
                    size={18}
                    className="
                        text-neutral-400
                        transition-colors
                        duration-300
                        group-hover:text-cyan-300
                    "
                />

                {!collapsed && (
                    <span
                        className="
                            text-sm
                            text-neutral-300
                            transition-colors
                            duration-300
                            group-hover:text-white
                        "
                    >
                        Settings
                    </span>
                )}
            </button>

            <button
                type="button"
                onClick={onHelp}
                className={`
                    group
                    mt-2
                    flex
                    w-full
                    items-center
                    rounded-xl
                    transition-all
                    duration-300
                    hover:bg-white/5

                    ${collapsed
                        ? "justify-center p-3"
                        : "gap-3 px-3 py-3"
                    }
                `}
            >
                <HelpCircle
                    size={18}
                    className="
                        text-neutral-400
                        transition-colors
                        duration-300
                        group-hover:text-cyan-300
                    "
                />

                {!collapsed && (
                    <span
                        className="
                            text-sm
                            text-neutral-300
                            transition-colors
                            duration-300
                            group-hover:text-white
                        "
                    >
                        Help Center
                    </span>
                )}
            </button>

            {!collapsed && (
                <AccountCard className="mt-5" />
            )}
        </div>
    );
}
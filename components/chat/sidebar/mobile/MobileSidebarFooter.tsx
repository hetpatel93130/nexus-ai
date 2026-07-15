"use client";

import AccountCard from "@/components/chat/account/AccountCard";

import { HelpCircle, Settings } from "lucide-react";

interface MobileSidebarFooterProps {
    onSettings?: () => void;
    onHelp?: () => void;
    onAccount?: () => void;
}

export default function MobileSidebarFooter({
    onSettings,
    onHelp,
    onAccount,
}: MobileSidebarFooterProps) {
    return (
        <div
            className="
                border-t
                border-white/10

                px-4
                py-4

                pb-[max(1rem,env(safe-area-inset-bottom))]
            "
        >
            <AccountCard
                onClick={onAccount}
            />

            <button
                type="button"
                onClick={onSettings}
                className="
                    mt-4

                    flex
                    w-full
                    items-center
                    gap-3

                    rounded-2xl

                    px-4
                    py-3.5

                    text-white/80

                    transition-all
                    duration-200

                    hover:bg-white/[0.05]

                    active:scale-[0.985]
                "
            >
                <Settings size={18} />

                <span className="text-sm font-medium">
                    Settings
                </span>
            </button>

            <button
                type="button"
                onClick={onHelp}
                className="
                    flex
                    w-full
                    items-center
                    gap-3

                    rounded-2xl

                    px-4
                    py-3.5

                    text-white/80

                    transition-all
                    duration-200

                    hover:bg-white/[0.05]

                    active:scale-[0.985]
                "
            >
                <HelpCircle size={18} />

                <span className="text-sm font-medium">
                    Help Center
                </span>
            </button>
        </div>
    );
}
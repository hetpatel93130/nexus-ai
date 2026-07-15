"use client";

import { useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import {
    AccountModal,
    AboutModal,
    SettingsModal,
} from "@/components/settings";

import {
    HelpCenterSheet,
    HelpSection,
    HelpCategoryCard,
    SupportButton,
    HelpInfoSheet,
} from "@/components/help";

import {
    CircleHelp,
    Bug,
    Lightbulb,
    Shield,
    FileText,
    Rocket,
    Mail,
} from "lucide-react";
import type { HelpTopic } from "@/components/help/helpContent";

import { useChatSessionContext } from "@/hooks/useChatSessionContext";

import MobileSidebarHeader from "./MobileSidebarHeader";
import MobileConversationList from "./MobileConversationList";
import MobileSidebarFooter from "./MobileSidebarFooter";

interface MobileSidebarProps {
    open: boolean;
    onClose: () => void;
    onOpenSearch?: () => void;
}

export default function MobileSidebar({
    open,
    onClose,
    onOpenSearch,
}: MobileSidebarProps) {
    const {
        sessions,
        currentSessionId,
        selectSession,
        createSession,
        renameSession,
        deleteSession,
    } = useChatSessionContext();

    const [settingsOpen, setSettingsOpen] =
        useState(false);

    const [accountOpen, setAccountOpen] =
        useState(false);

    const [aboutOpen, setAboutOpen] =
        useState(false);
    const [helpOpen, setHelpOpen] =
        useState(false);
    const [selectedHelp, setSelectedHelp] =
        useState<HelpTopic | null>(null);

    return (
        <>
            <AnimatePresence>
                {open && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{
                                duration: 0.22,
                            }}
                            onClick={onClose}
                            className="
                                fixed
                                inset-0
                                z-[120]

                                bg-black/55

                                backdrop-blur-[3px]
                            "
                        />

                        <motion.aside
                            initial={{
                                x: "-100%",
                            }}
                            animate={{
                                x: 0,
                            }}
                            exit={{
                                x: "-100%",
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 320,
                                damping: 34,
                            }}
                            className="
                                fixed
                                inset-y-0
                                left-0

                                z-[121]

                                flex
                                h-dvh
                                w-[86vw]

                                min-w-[300px]
                                max-w-[360px]

                                flex-col

                                overflow-hidden

                                border-r
                                border-white/10

                                bg-gradient-to-b
                                from-[#050914]
                                via-[#05070F]
                                to-[#03040A]

                                shadow-[0_40px_120px_rgba(0,0,0,.55)]

                                backdrop-blur-3xl

                                pt-[env(safe-area-inset-top)]
                                pb-[env(safe-area-inset-bottom)]
                            "
                        >
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,.10),transparent_60%)]" />

                            <div className="relative flex h-full flex-col">
                                <MobileSidebarHeader
                                    onClose={onClose}
                                    onNewChat={() => {
                                        createSession();
                                        onClose();
                                    }}
                                    onOpenSearch={() => {
                                        onClose();
                                        onOpenSearch?.();
                                    }}
                                />

                                <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
                                    <MobileConversationList
                                        conversations={
                                            sessions
                                        }
                                        activeConversationId={
                                            currentSessionId
                                        }
                                        onSelect={(
                                            id
                                        ) => {
                                            selectSession(
                                                id
                                            );

                                            onClose();
                                        }}
                                        onRename={
                                            renameSession
                                        }
                                        onDelete={
                                            deleteSession
                                        }
                                    />
                                </div>

                                <MobileSidebarFooter
                                    onSettings={() =>
                                        setSettingsOpen(true)
                                    }
                                    onHelp={() =>
                                        setHelpOpen(true)
                                    }
                                />
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            <SettingsModal
                open={settingsOpen}
                onClose={() =>
                    setSettingsOpen(false)
                }
                onAccount={() => {
                    setSettingsOpen(false);
                    setAccountOpen(true);
                }}
                onAbout={() => {
                    setSettingsOpen(false);
                    setAboutOpen(true);
                }}
            />

            <AccountModal
                open={accountOpen}
                onClose={() =>
                    setAccountOpen(false)
                }
                onGoogle={() => { }}
                onApple={() => { }}
            />

            <AboutModal
                open={aboutOpen}
                onClose={() =>
                    setAboutOpen(false)
                }
                onReleaseNotes={() => { }}
                onPrivacy={() => { }}
                onTerms={() => { }}
                onLicenses={() => { }}
            />
            <HelpCenterSheet
                open={helpOpen}
                onClose={() =>
                    setHelpOpen(false)
                }
            >
                <HelpSection title="FAQ">
                    <HelpCategoryCard
                        icon={<CircleHelp size={20} />}
                        title="Frequently Asked Questions"
                        description="Learn how Nexus AI works."
                        onClick={() =>
                            setSelectedHelp("faq")
                        }
                    />
                </HelpSection>

                <HelpSection title="Support">
                    <HelpCategoryCard
                        icon={<Mail size={20} />}
                        title="Contact Support"
                        description="Need help? Reach out to us."
                        onClick={() =>
                            setSelectedHelp("support")
                        }
                    />

                    <HelpCategoryCard
                        icon={<Bug size={20} />}
                        title="Report a Bug"
                        description="Found an issue? Let us know."
                        onClick={() =>
                            setSelectedHelp("bug")
                        }
                    />

                    <HelpCategoryCard
                        icon={<Lightbulb size={20} />}
                        title="Request a Feature"
                        description="Suggest improvements."
                        onClick={() =>
                            setSelectedHelp("feature")
                        }
                    />
                </HelpSection>

                <HelpSection title="Legal">
                    <HelpCategoryCard
                        icon={<Shield size={20} />}
                        title="Privacy Policy"
                        onClick={() =>
                            setSelectedHelp("privacy")
                        }
                    />

                    <HelpCategoryCard
                        icon={<FileText size={20} />}
                        title="Terms of Service"
                        onClick={() =>
                            setSelectedHelp("terms")
                        }
                    />
                </HelpSection>

                <HelpSection title="About">
                    <HelpCategoryCard
                        icon={<Rocket size={20} />}
                        title="Release Notes"
                        description="See what's new in Nexus AI."
                        onClick={() =>
                            setSelectedHelp("release")
                        }
                    />
                </HelpSection>

                <SupportButton
                    onClick={() =>
                        setSelectedHelp("support")
                    }
                />
            </HelpCenterSheet>
            <HelpInfoSheet
                topic={selectedHelp}
                open={selectedHelp !== null}
                onClose={() =>
                    setSelectedHelp(null)
                }
            />
        </>
    );
}
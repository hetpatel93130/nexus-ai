"use client";

import { AnimatePresence, motion } from "framer-motion";
import BrowserWindow from "@/components/ui/BrowserWindow";

import {
    BuildPreview,
    ConnectPreview,
    CreatePreview,
    DiscoverPreview,
    ThinkPreview,
} from "./experience";

interface Props {
    active: string;
}

export default function ExperiencePreview({
    active,
}: Props) {
    const renderPreview = () => {
        switch (active) {
            case "Think":
                return <ThinkPreview />;

            case "Build":
                return <BuildPreview />;

            case "Create":
                return <CreatePreview />;

            case "Discover":
                return <DiscoverPreview />;

            case "Connect":
                return <ConnectPreview />;

            default:
                return <ThinkPreview />;
        }
    };

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={active}
                initial={{
                    opacity: 0,
                    y: 12,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                exit={{
                    opacity: 0,
                    y: -12,
                }}
                transition={{
                    duration: 0.25,
                }}
                className="mt-8"
            >
                <BrowserWindow
                    title="Live Nexus Session"
                >
                    {renderPreview()}
                </BrowserWindow>
            </motion.div>
        </AnimatePresence>
    );
}
"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import MobilePrimaryButton from "../components/MobilePrimaryButton";
import PremiumCloudScrollCue from "./PremiumCloudScrollCue";

function MobileHeroActions() {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 18,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.7,
                delay: 0.24,
                ease: "easeOut",
            }}
            className="
                mb-14

                flex
                w-full
                flex-col

                gap-5
            "
        >
            <MobilePrimaryButton href="/chat">
                <span className="flex items-center gap-2">
                    Launch Nexus

                    <ArrowRight
                        size={18}
                        strokeWidth={2.5}
                    />
                </span>
            </MobilePrimaryButton>

            <PremiumCloudScrollCue />
        </motion.div>
    );
}

export default memo(MobileHeroActions);
"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import MobilePrimaryButton from "../components/MobilePrimaryButton";
import MobileSecondaryButton from "../components/MobileSecondaryButton";

function MobileHeroActions() {
    const scrollToFeatures = () => {
        const element = document.getElementById("features");

        if (!element) return;

        const y =
            element.getBoundingClientRect().top +
            window.scrollY -
            90;

        window.scrollTo({
            top: y,
            behavior: "smooth",
        });
    };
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

                gap-3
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

            <MobileSecondaryButton href="#features">
                Discover Features
            </MobileSecondaryButton>
        </motion.div>
    );
}

export default memo(MobileHeroActions);
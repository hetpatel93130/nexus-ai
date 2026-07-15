"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import {
    Brain,
    Sparkles,
    Code2,
    Search,
    ArrowUpRight,
} from "lucide-react";

import MobileContainer from "../components/MobileContainer";
import MobileSection from "../components/MobileSection";

const FEATURES = [
    {
        icon: Brain,
        title: "Think",
        description:
            "Reason deeply, solve problems and organize complex ideas with AI.",
    },
    {
        icon: Sparkles,
        title: "Create",
        description:
            "Generate beautiful writing, images and content in seconds.",
    },
    {
        icon: Code2,
        title: "Code",
        description:
            "Build software faster with streaming code generation and debugging.",
    },
    {
        icon: Search,
        title: "Research",
        description:
            "Explore topics, compare information and learn with confidence.",
    },
];

function MobileFeatureGrid() {
    return (
        <MobileSection
            id="features"
            className="pb-28"
        >
            <MobileContainer>

                <div

                    className="mb-14 text-center"
                >
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                        CAPABILITIES
                    </p>

                    <h2 className="text-[38px] font-black leading-none tracking-[-0.05em] text-white">
                        Built for
                        <br />
                        everything.
                    </h2>

                    <p className="mx-auto mt-5 max-w-[320px] text-[16px] leading-7 text-white/65">
                        One intelligent workspace that adapts
                        to how you think, create and work.
                    </p>
                </div>

                <div className="space-y-5">
                    {FEATURES.map(
                        (
                            feature,
                            index
                        ) => {
                            const Icon =
                                feature.icon;

                            return (
                                <motion.div
                                    key={
                                        feature.title
                                    }
                                    initial={{
                                        opacity: 0,
                                        y: 35,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    viewport={{
                                        once: true,
                                        amount: 0.2,
                                    }}
                                    transition={{
                                        delay:
                                            index *
                                            0.08,
                                        duration: 0.55,
                                    }}
                                    className="
                                        group

                                        rounded-[30px]

                                        border
                                        border-white/10

                                        bg-white/[0.045]

                                        p-7

                                        backdrop-blur-3xl

                                        transition-all

                                        duration-300
                                    "
                                >
                                    <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                                        <Icon
                                            size={
                                                30
                                            }
                                        />
                                    </div>

                                    <h3 className="text-[28px] font-bold tracking-[-0.04em] text-white">
                                        {
                                            feature.title
                                        }
                                    </h3>

                                    <p className="mt-4 text-[16px] leading-8 text-white/65">
                                        {
                                            feature.description
                                        }
                                    </p>

                                    <div className="mt-8 flex items-center gap-2 text-cyan-300">
                                        <span className="text-[15px] font-medium">
                                            Explore
                                        </span>

                                        <ArrowUpRight
                                            size={
                                                18
                                            }
                                        />
                                    </div>
                                </motion.div>
                            );
                        }
                    )}
                </div>
            </MobileContainer>
        </MobileSection>
    );
}

export default memo(MobileFeatureGrid);
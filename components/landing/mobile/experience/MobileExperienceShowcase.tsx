"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import {
    Sparkles,
    Brain,
    Code2,
    Globe,
} from "lucide-react";

import MobileContainer from "../components/MobileContainer";
import MobileSection from "../components/MobileSection";
import {
    ChatPreview,
    CodePreview,
    CreatePreview,
    ResearchPreview,
} from "../previews";
const EXPERIENCES = [
    {
        icon: Brain,
        title: "Think Smarter",
        subtitle: "Reason through complex ideas.",
    },
    {
        icon: Sparkles,
        title: "Create Faster",
        subtitle: "Write, design and build in seconds.",
    },
    {
        icon: Code2,
        title: "Code Better",
        subtitle: "From prototypes to production.",
    },
    {
        icon: Globe,
        title: "Explore More",
        subtitle: "Research anything with confidence.",
    },
];

function MobileExperienceShowcase() {
    return (
        <div id="experience">
            <MobileSection className="pb-28">
                <MobileContainer>

                    <div className="mb-14 text-center">

                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                            EXPERIENCE
                        </p>

                        <h2 className="text-[38px] font-black tracking-[-0.05em] leading-none text-white">
                            Designed for
                            <br />
                            every workflow.
                        </h2>

                    </div>

                    <div className="space-y-6">
                        {EXPERIENCES.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: index * 0.08,
                                        duration: 0.55,
                                    }}
                                    className="
                                    relative
                                    overflow-hidden
                                    rounded-[32px]
                                    border
                                    border-white/10
                                    bg-gradient-to-br
                                    from-white/[0.06]
                                    to-white/[0.03]
                                    p-7
                                    backdrop-blur-3xl
                                "
                                >
                                    <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                                        <Icon size={30} />
                                    </div>

                                    <h3 className="text-[28px] font-bold tracking-[-0.04em] text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-[16px] leading-7 text-white/65">
                                        {item.subtitle}
                                    </p>

                                    <div className="mt-8">
                                        {index === 0 && <ChatPreview />}

                                        {index === 1 && <CreatePreview />}

                                        {index === 2 && <CodePreview />}

                                        {index === 3 && <ResearchPreview />}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                </MobileContainer>
            </MobileSection>
        </div>
    );
}

export default memo(MobileExperienceShowcase);
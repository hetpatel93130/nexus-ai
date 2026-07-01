"use client";

import { motion } from "framer-motion";

interface ExperienceTabsProps {
    active: string;
    onChange: (value: string) => void;
}

const tabs = [
    "Think",
    "Build",
    "Create",
    "Discover",
    "Connect",
];

export default function ExperienceTabs({
    active,
    onChange,
}: ExperienceTabsProps) {
    return (
        <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.03] p-1 backdrop-blur-xl">
            {tabs.map((tab) => {
                const isActive = active === tab;

                return (
                    <button
                        key={tab}
                        onClick={() => onChange(tab)}
                        className="relative rounded-xl px-5 py-2.5 text-sm font-medium"
                    >
                        {isActive && (
                            <motion.div
                                layoutId="experience-pill"
                                transition={{
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 32,
                                }}
                                className="absolute inset-0 rounded-xl bg-cyan-400"
                            />
                        )}

                        <span
                            className={`relative z-10 transition-colors ${isActive
                                ? "text-black"
                                : "text-white/65"
                                }`}
                        >
                            {tab}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
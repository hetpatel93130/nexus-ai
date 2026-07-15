"use client";

import { memo } from "react";
import { motion } from "framer-motion";

const stats = [
    {
        value: "Human",
        label: "Experience First",
    },
    {
        value: "∞",
        label: "Possibilities",
    },
    {
        value: "24/7",
        label: "Always Ready",
    },
];

function MobileHeroStats() {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.75,
                delay: 0.35,
            }}
            className="
                grid
                w-full

                grid-cols-3

                gap-3
            "
        >
            {stats.map((stat) => (
                <div
                    key={stat.value}
                    className="
                        rounded-2xl

                        border
                        border-white/8

                        bg-white/[0.035]

                        px-3
                        py-5

                        backdrop-blur-2xl

                        transition-all
                        duration-300
                    "
                >
                    <div
                        className="
                            text-center
                        "
                    >
                        <h3
                            className="
                                text-[26px]

                                font-bold

                                tracking-[-0.04em]

                                text-white
                            "
                        >
                            {stat.value}
                        </h3>

                        <p
                            className="
                                mt-2

                                text-[11px]

                                leading-5

                                text-white/55
                            "
                        >
                            {stat.label}
                        </p>
                    </div>
                </div>
            ))}
        </motion.div>
    );
}

export default memo(MobileHeroStats);
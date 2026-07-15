"use client";

import { memo } from "react";
import { motion } from "framer-motion";

function MobileHeroHeading() {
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
                delay: 0.08,
                ease: "easeOut",
            }}
            className="
                mb-8

                max-w-[340px]

                text-center
            "
        >
            <h1
                className="
                    text-[44px]

                    font-black

                    leading-[0.96]

                    tracking-[-0.055em]

                    text-white
                "
            >
                One AI.
            </h1>

            <h1
                className="
                    mt-3

                    bg-gradient-to-r

                    from-cyan-200
                    via-sky-300
                    to-violet-300

                    bg-clip-text

                    text-[42px]

                    font-black

                    leading-[0.98]

                    tracking-[-0.055em]

                    text-transparent
                "
            >
                Infinite
                <br />
                Possibilities.
            </h1>
        </motion.div>
    );
}

export default memo(MobileHeroHeading);
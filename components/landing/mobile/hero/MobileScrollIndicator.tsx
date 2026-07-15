"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

function MobileScrollIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{
                opacity: [0.25, 1, 0.25],
                y: [0, 4, 0],
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            className="
                mt-10

                flex
                flex-col
                items-center

                text-white/35
            "
        >
            <span
                className="
                    text-[11px]

                    tracking-[0.18em]

                    uppercase
                "
            >
                Scroll
            </span>

            <ChevronDown
                size={18}
                className="mt-2"
            />
        </motion.div>
    );
}

export default memo(MobileScrollIndicator);
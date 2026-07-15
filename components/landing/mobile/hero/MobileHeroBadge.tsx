"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import MobileBadge from "../components/MobileBadge";

function MobileHeroBadge() {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 12,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.55,
            }}
            className="mb-8"
        >
            <MobileBadge>
                <Sparkles size={14} />

                <span>
                    The Future of Human Intelligence
                </span>
            </MobileBadge>
        </motion.div>
    );
}

export default memo(MobileHeroBadge);
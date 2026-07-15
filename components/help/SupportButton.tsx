"use client";

import { memo } from "react";

import { motion } from "framer-motion";
import { LifeBuoy } from "lucide-react";

interface SupportButtonProps {
    onClick?: () => void;
}

function SupportButton({
    onClick,
}: SupportButtonProps) {
    return (
        <motion.button
            whileHover={{
                scale: 1.01,
            }}
            whileTap={{
                scale: 0.985,
            }}
            type="button"
            onClick={onClick}
            className="
group

relative

mt-8

flex
w-full

items-center
justify-center
gap-3

overflow-hidden

rounded-[24px]

border
border-cyan-500/20

bg-cyan-500/10

px-5
py-4

text-white

shadow-[0_0_40px_rgba(34,211,238,.10)]

transition-all
duration-300

hover:border-cyan-400/35
hover:bg-cyan-500/15
"
        >
            <div
                className="
pointer-events-none

absolute
inset-0

bg-[radial-gradient(circle_at_top,rgba(34,211,238,.10),transparent_70%)]
"
            />

            <LifeBuoy
                size={19}
                className="relative text-cyan-300"
            />

            <span
                className="
relative

text-[15px]

font-semibold
"
            >
                Contact Nexus Support
            </span>
        </motion.button>
    );
}

export default memo(
    SupportButton
);
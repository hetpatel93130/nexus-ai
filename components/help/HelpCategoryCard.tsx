"use client";

import { memo, type ReactNode } from "react";

import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface HelpCategoryCardProps {
    icon: ReactNode;
    title: string;
    description?: string;
    onClick?: () => void;
}

function HelpCategoryCard({
    icon,
    title,
    description,
    onClick,
}: HelpCategoryCardProps) {
    return (
        <motion.button
            whileTap={{
                scale: 0.985,
            }}
            type="button"
            onClick={onClick}
            className="
group

flex
w-full

items-center
gap-4

rounded-[22px]

border
border-white/8

bg-white/[0.035]

px-4
py-4

text-left

backdrop-blur-xl

transition-all
duration-300

hover:border-cyan-400/20
hover:bg-white/[0.05]
"
        >
            <div
                className="
flex

h-12
w-12

items-center
justify-center

rounded-2xl

border
border-cyan-400/10

bg-cyan-500/10

text-cyan-300

shrink-0
"
            >
                {icon}
            </div>

            <div className="min-w-0 flex-1">
                <h3
                    className="
truncate

text-[15px]

font-semibold

text-white
"
                >
                    {title}
                </h3>

                {description && (
                    <p
                        className="
mt-1

text-[12px]

leading-relaxed

text-white/45
"
                    >
                        {description}
                    </p>
                )}
            </div>

            <ChevronRight
                size={18}
                className="
shrink-0

text-white/25

transition-transform
duration-300

group-hover:translate-x-1
"
            />
        </motion.button>
    );
}

export default memo(
    HelpCategoryCard
);
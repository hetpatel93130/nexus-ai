"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/cn";

interface SettingsCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    onClick: () => void;
    className?: string;
}

export default function SettingsCard({
    title,
    description,
    icon,
    onClick,
    className,
}: SettingsCardProps) {
    return (
        <motion.button
            type="button"
            whileHover={{
                y: -2,
                scale: 1.01,
            }}
            whileTap={{
                scale: 0.985,
            }}
            transition={{
                type: "spring",
                stiffness: 380,
                damping: 24,
            }}
            onClick={onClick}
            className={cn(
                `
                group
                relative
                w-full
                overflow-hidden

                rounded-[26px]

                border
                border-white/10

                bg-[linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.03))]

                p-5

                text-left

                backdrop-blur-3xl

                transition-all
                duration-500

                hover:border-cyan-400/25
                hover:shadow-[0_0_45px_rgba(34,211,238,.10)]
                `,
                className
            )}
        >
            <div
                className="
                    absolute
                    inset-0

                    rounded-[26px]

                    bg-gradient-to-b
                    from-white/10
                    via-transparent
                    to-transparent

                    opacity-60
                "
            />

            <div className="relative z-10 flex items-center gap-4">
                <div
                    className="
                        flex
                        h-12
                        w-12
                        shrink-0
                        items-center
                        justify-center

                        rounded-2xl

                        border
                        border-white/10

                        bg-white/5

                        text-cyan-300

                        transition-all
                        duration-300

                        group-hover:border-cyan-400/25
                        group-hover:bg-cyan-400/10
                    "
                >
                    {icon}
                </div>

                <div className="min-w-0 flex-1">
                    <h3
                        className="
                            text-[17px]
                            font-semibold
                            tracking-[-0.03em]
                            text-white
                        "
                    >
                        {title}
                    </h3>

                    <p
                        className="
                            mt-1

                            text-sm

                            leading-6

                            text-white/55
                        "
                    >
                        {description}
                    </p>
                </div>

                <ChevronRight
                    size={18}
                    className="
                        text-white/35

                        transition-all
                        duration-300

                        group-hover:translate-x-1
                        group-hover:text-cyan-300
                    "
                />
            </div>
        </motion.button>
    );
}
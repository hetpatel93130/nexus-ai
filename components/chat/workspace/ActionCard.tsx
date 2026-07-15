"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, LucideIcon } from "lucide-react";

interface ActionCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    accent?: "cyan" | "violet" | "emerald" | "amber" | "blue" | "pink";
    onClick?: () => void;
}

const accentClasses = {
    cyan: {
        glow: "bg-cyan-500/10",
        icon: "text-cyan-300",
        border: "group-hover:border-cyan-400/30",
    },
    violet: {
        glow: "bg-violet-500/10",
        icon: "text-violet-300",
        border: "group-hover:border-violet-400/30",
    },
    emerald: {
        glow: "bg-emerald-500/10",
        icon: "text-emerald-300",
        border: "group-hover:border-emerald-400/30",
    },
    amber: {
        glow: "bg-amber-500/10",
        icon: "text-amber-300",
        border: "group-hover:border-amber-400/30",
    },
    blue: {
        glow: "bg-blue-500/10",
        icon: "text-blue-300",
        border: "group-hover:border-blue-400/30",
    },
    pink: {
        glow: "bg-pink-500/10",
        icon: "text-pink-300",
        border: "group-hover:border-pink-400/30",
    },
} as const;

export default function ActionCard({
    title,
    description,
    icon: Icon,
    accent = "cyan",
    onClick,
}: ActionCardProps) {
    const styles = accentClasses[accent];

    return (
        <motion.button
            type="button"
            onClick={onClick}
            whileHover={{
                y: -2,
                scale: 1.01,
            }}

            whileTap={{
                scale: 0.975,
            }}

            transition={{
                type: "spring",
                stiffness: 260,
                damping: 22,
            }}
            className={`
    group

    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-cyan-400/30
    focus-visible:ring-offset-2
    focus-visible:ring-offset-[#02050B]
                relative
                overflow-hidden
rounded-2xl
sm:rounded-[28px]

                border
                border-white/10

              bg-white/[0.035]

   p-4
sm:p-5
lg:p-6

                text-left

               backdrop-blur-3xl

                transition-all
                duration-300

                ${styles.border}
            `}
        >
            <div
                className={`
                    pointer-events-none
                    absolute
                    -right-16
                    -top-16
                    h-32
                    w-32
                    sm:h-40
                    sm:w-40
                    rounded-full
                    blur-3xl
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                    ${styles.glow}
                `}
            />

            <div className="relative flex h-full flex-col">

                <div
                    className={`
                       mb-3
                        flex

                       h-9
w-9

                        sm:h-11
                        sm:w-11

                        lg:h-12
                        lg:w-12

                        items-center
                        justify-center

                        rounded-2xl

                        border
                        border-white/10

                       bg-white/[0.045]

                        ${styles.icon}
                    `}
                >
                    <Icon className="h-4 w-4 sm:h-6 sm:w-6" />
                </div>

                <h3
                    className="
                        text-[15px]
                        sm:text-lg
                        lg:text-xl

                        font-semibold
                        tracking-[-0.015em]
                        text-white
                    "
                >
                    {title}
                </h3>

                <p
                    className="
                        mt-2

                        flex-1

                       text-[13px]
sm:text-[14px]

leading-[1.65]
sm:leading-[1.7]

tracking-[-0.01em]

                        text-zinc-400
                    "
                >
                    {description}
                </p>

                <div
                    className="
        mt-5
sm:mt-6
lg:mt-8

                        flex
                        items-center
                        justify-between
                    "
                >
                    <span
                        className="
                            text-xs
                            sm:text-sm

                            font-medium

                            text-zinc-500

                            transition-colors

                            group-hover:text-zinc-300
                        "
                    >
                        Explore
                    </span>

                    <div
                        className="
                            flex

                            h-7
w-7

                            sm:h-9
                            sm:w-9

                            lg:h-10
                            lg:w-10

                            items-center
                            justify-center

                            rounded-lg
                            sm:rounded-xl

                            border
                            border-white/10

                            bg-white/[0.05]

                            transition-all
                            duration-300

                           group-hover:translate-x-0.5
group-hover:-translate-y-0.5
                        "
                    >
                        <ArrowUpRight
                            className="h-3.5 w-3.5 sm:h-5 sm:w-5 text-zinc-300"
                        />
                    </div>
                </div>
            </div>
        </motion.button>
    );
}
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, LucideIcon } from "lucide-react";

import { Card } from "@/components/ui";
import { cn } from "@/lib/cn";

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    className?: string;
}

export default function FeatureCard({
    icon: Icon,
    title,
    description,
    className,
}: FeatureCardProps) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 20,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.25,
            }}
            transition={{
                duration: 0.45,
            }}
        >
            <Card
                hover
                className={cn(
                    "group relative h-full overflow-hidden",
                    className
                )}
            >
                {/* Soft Hover Glow */}

                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">

                    <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cyan-400/10 blur-3xl" />

                </div>

                {/* Animated Light Sweep */}

                <div className="pointer-events-none absolute inset-0 overflow-hidden">

                    <div className="absolute -left-40 top-0 h-full w-20 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-[450px]" />

                </div>

                <div className="relative">

                    <div className="flex items-start justify-between">

                        <motion.div
                            whileHover={{
                                scale: 1.08,
                            }}
                            transition={{
                                duration: 0.2,
                            }}
                            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/15 via-blue-500/15 to-violet-500/15"
                        >
                            <Icon
                                size={30}
                                className="text-cyan-300 transition-colors duration-300 group-hover:text-cyan-200"
                            />
                        </motion.div>

                        <ArrowUpRight
                            size={20}
                            className="text-white/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300"
                        />

                    </div>

                    <h3 className="mt-8 text-2xl font-semibold text-white">

                        {title}

                    </h3>

                    <p className="mt-4 leading-7 text-white/60">

                        {description}

                    </p>

                    {/* Bottom Accent */}

                    <motion.div
                        initial={{
                            scaleX: 0,
                        }}
                        whileHover={{
                            scaleX: 1,
                        }}
                        className="mt-8 h-px origin-left bg-gradient-to-r from-cyan-400 via-blue-400 to-transparent"
                    />

                </div>
            </Card>
        </motion.div>
    );
}
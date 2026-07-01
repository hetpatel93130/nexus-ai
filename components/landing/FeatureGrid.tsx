"use client";

import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import {
    Brain,
    Sparkles,
    Code2,
    Globe,
    ShieldCheck,
    Zap,
} from "lucide-react";

const features = [
    {
        icon: Brain,
        title: "Intelligent Reasoning",
        description:
            "Analyze complex questions, break down problems, and generate thoughtful answers with clarity.",
    },
    {
        icon: Sparkles,
        title: "Creative Generation",
        description:
            "Write, brainstorm, design ideas, and create content that feels natural and polished.",
    },
    {
        icon: Code2,
        title: "Developer Companion",
        description:
            "Build software, debug code, architect systems, and accelerate development workflows.",
    },
    {
        icon: Globe,
        title: "Knowledge Without Limits",
        description:
            "Learn across disciplines with explanations that adapt to your level of understanding.",
    },
    {
        icon: ShieldCheck,
        title: "Built for Trust",
        description:
            "Designed to provide reliable assistance while keeping transparency at the center of every interaction.",
    },
    {
        icon: Zap,
        title: "Fast & Fluid",
        description:
            "Optimized to make every conversation feel responsive, smooth, and enjoyable.",
    },
];

export default function FeatureGrid() {
    return (
        <section
            id="features"
            className="relative py-32 px-6"
        >
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <p className="mb-4 text-cyan-300 font-medium tracking-[0.25em] uppercase">
                        Capabilities
                    </p>

                    <h2 className="text-4xl font-bold text-white md:text-6xl">
                        Designed around
                        <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">
                            {" "}human thinking
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-white/60">
                        Every capability in Nexus AI is crafted to make
                        conversations feel intuitive, productive, and inspiring.
                    </p>
                </motion.div>

                <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {features.map((feature) => (
                        <FeatureCard
                            key={feature.title}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
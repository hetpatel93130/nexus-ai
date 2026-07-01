"use client";

import { motion } from "framer-motion";
import {
    Brain,
    Code2,
    GraduationCap,
    Lightbulb,
} from "lucide-react";

const capabilities = [
    {
        icon: Brain,
        title: "Think",
        description:
            "Break down difficult questions, analyze ideas from multiple perspectives, and help you make better decisions.",
    },
    {
        icon: Code2,
        title: "Build",
        description:
            "From prototypes to production systems, Nexus AI accelerates software development with precision and clarity.",
    },
    {
        icon: GraduationCap,
        title: "Learn",
        description:
            "Understand concepts instead of memorizing them through adaptive explanations tailored to your level.",
    },
    {
        icon: Lightbulb,
        title: "Create",
        description:
            "Generate ideas, write compelling content, design workflows, and unlock new creative possibilities.",
    },
];

export default function CapabilityShowcase() {
    return (
        <section
            id="capabilities"
            className="relative overflow-hidden px-6 py-36"
        >
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <p className="mb-4 font-medium uppercase tracking-[0.3em] text-cyan-300">
                        Experience
                    </p>

                    <h2 className="text-4xl font-bold leading-tight text-white md:text-6xl">
                        More than answers.
                        <br />
                        An intelligent
                        <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                            {" "}creative partner.
                        </span>
                    </h2>

                    <p className="mt-8 text-lg leading-8 text-white/60">
                        Nexus AI adapts to the way you think—whether you're solving
                        complex problems, building products, learning something
                        new, or creating your next big idea.
                    </p>
                </motion.div>

                <div className="mt-24 grid gap-8 lg:grid-cols-2">
                    {capabilities.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.title}
                                initial={{
                                    opacity: 0,
                                    y: 40,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.1,
                                }}
                                whileHover={{
                                    y: -8,
                                }}
                                className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-10 backdrop-blur-3xl"
                            >
                                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                                    <div className="absolute -right-28 -top-28 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
                                </div>

                                <div className="relative">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-violet-500/20">
                                        <Icon
                                            size={30}
                                            className="text-cyan-300"
                                        />
                                    </div>

                                    <h3 className="mt-8 text-3xl font-semibold text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-5 text-lg leading-8 text-white/60">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
"use client";

import {
    Brain,
    Code2,
    Sparkles,
    Globe2,
} from "lucide-react";

const pillars = [
    {
        icon: Brain,
        title: "Think",
        description:
            "Reason through difficult ideas with clarity.",
    },
    {
        icon: Code2,
        title: "Build",
        description:
            "Develop software and solve technical problems faster.",
    },
    {
        icon: Sparkles,
        title: "Create",
        description:
            "Generate ideas, content, and creative solutions effortlessly.",
    },
    {
        icon: Globe2,
        title: "Explore",
        description:
            "Learn, research, and discover knowledge naturally.",
    },
];

export default function Stats() {
    return (
        <section className="px-6 py-24">
            <div className="mx-auto max-w-7xl">

                <div className="mb-16 text-center">

                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        Built Around
                        <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">
                            {" "}How Humans Think
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/60">
                        Nexus AI adapts to your workflow instead of forcing
                        you to adapt to the technology.
                    </p>

                </div>

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

                    {pillars.map((pillar) => {
                        const Icon = pillar.icon;

                        return (
                            <div
                                key={pillar.title}
                                className="rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">

                                    <Icon
                                        className="text-cyan-300"
                                        size={28}
                                    />

                                </div>

                                <h3 className="mt-8 text-2xl font-bold text-white">
                                    {pillar.title}
                                </h3>

                                <p className="mt-4 leading-7 text-white/60">
                                    {pillar.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}
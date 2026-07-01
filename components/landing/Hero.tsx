"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import AiOrb from "./AiOrb";

export default function Hero() {
    const scrollToFeatures = () => {
        document
            .getElementById("features")
            ?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
    };

    return (
        <section className="relative flex min-h-screen items-center px-6">
            <div className="mx-auto grid w-full max-w-7xl items-center gap-20 pt-24 lg:grid-cols-2">
                {/* Left */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-cyan-300">
                        <Sparkles size={16} />

                        The Future of Human Intelligence
                    </div>

                    <h1 className="text-5xl font-black leading-tight text-white md:text-7xl">

                        One AI.

                        <br />

                        <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">
                            Infinite Possibilities.
                        </span>

                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-8 text-white/65">

                        Nexus AI brings conversations,
                        creativity, coding, research,
                        learning, and productivity together
                        into one beautifully designed AI experience.

                    </p>

                    <div className="mt-12 flex flex-wrap gap-5">

                        <Link
                            href="/chat"
                            className="group flex items-center gap-2 rounded-2xl bg-cyan-500 px-8 py-4 font-semibold text-black transition hover:bg-cyan-400"
                        >
                            Launch Nexus

                            <ArrowRight
                                size={18}
                                className="transition group-hover:translate-x-1"
                            />

                        </Link>

                        <button
                            onClick={scrollToFeatures}
                            className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-white transition hover:bg-white/10"
                        >
                            Discover Features
                        </button>

                    </div>

                    <div className="mt-16 flex gap-12">

                        <div>

                            <h2 className="text-3xl font-bold text-white">
                                Human
                            </h2>

                            <p className="text-white/50">
                                Experience First
                            </p>

                        </div>

                        <div>

                            <h2 className="text-3xl font-bold text-white">
                                ∞
                            </h2>

                            <p className="text-white/50">
                                Possibilities
                            </p>

                        </div>

                        <div>

                            <h2 className="text-3xl font-bold text-white">
                                24/7
                            </h2>

                            <p className="text-white/50">
                                Always Ready
                            </p>

                        </div>

                    </div>

                </motion.div>

                {/* Right */}

                <div className="flex justify-center">
                    <AiOrb />
                </div>
            </div>
        </section>
    );
}
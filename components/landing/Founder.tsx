"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Founder() {
    return (
        <section
            id="founder"
            className="relative px-6 py-36"
        >
            <div className="mx-auto max-w-7xl">
                <div className="overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">

                    <div className="grid lg:grid-cols-2">

                        {/* Left */}

                        <div className="flex items-center justify-center border-b border-white/10 p-12 lg:border-b-0 lg:border-r">

                            <div className="text-center">

                                <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-violet-500/20 text-6xl font-bold text-white">

                                    H

                                </div>

                                <h2 className="mt-8 text-4xl font-bold text-white">
                                    Het Patel
                                </h2>

                                <p className="mt-3 text-cyan-300">
                                    Founder & Creator
                                </p>

                                <div className="mx-auto mt-8 h-px w-24 bg-cyan-400/30" />

                                <p className="mt-8 text-white/50">
                                    Building the future of
                                    <br />
                                    Human Intelligence.
                                </p>

                            </div>

                        </div>

                        {/* Right */}

                        <div className="flex items-center p-12">

                            <div>

                                <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">

                                    THE VISION

                                </span>

                                <h2 className="mt-8 text-5xl font-bold leading-tight text-white">

                                    Nexus AI wasn't created
                                    to be another chatbot.

                                </h2>

                                <p className="mt-8 text-lg leading-8 text-white/65">

                                    It began with a simple goal:
                                    build an AI experience that people genuinely
                                    enjoy using—one that feels elegant,
                                    intuitive, and powerful.

                                </p>

                                <p className="mt-6 text-lg leading-8 text-white/65">

                                    Founded by <span className="font-semibold text-white">Het Patel</span>,
                                    Nexus AI focuses on crafting an exceptional
                                    AI product experience while integrating
                                    advanced language models responsibly.
                                    The vision is not just smarter AI,
                                    but better human experiences.

                                </p>

                                <Link
                                    href="/chat"
                                    className="mt-10 inline-flex items-center gap-2 text-cyan-300 transition hover:text-cyan-200"
                                >
                                    Experience Nexus AI

                                    <ArrowRight
                                        size={18}
                                    />

                                </Link>

                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}
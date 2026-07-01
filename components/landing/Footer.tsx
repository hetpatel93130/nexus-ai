"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const links = [
    {
        name: "Home",
        href: "/",
    },
    {
        name: "Chat",
        href: "/chat",
    },
    {
        name: "Features",
        href: "#features",
    },
    {
        name: "Founder",
        href: "#founder",
    },
];

export default function Footer() {
    return (
        <footer className="relative overflow-hidden border-t border-white/10 px-6 py-20">
            <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
                {/* Left */}
                <div>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center gap-3"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-violet-500/20">
                            <div className="h-4 w-4 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.8)]" />
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-white">
                                Nexus AI
                            </h3>

                            <p className="text-sm text-white/50">
                                Human Intelligence, Beautifully Reimagined
                            </p>
                        </div>
                    </motion.div>

                    <p className="mt-8 max-w-lg leading-8 text-white/55">
                        Nexus AI is built to make artificial intelligence feel
                        elegant, intuitive, and genuinely enjoyable to use.
                    </p>
                </div>

                {/* Right */}
                <div className="flex flex-wrap gap-8">
                    {links.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="group flex items-center gap-2 text-white/60 transition hover:text-cyan-300"
                        >
                            {item.name}

                            <ArrowUpRight
                                size={15}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </Link>
                    ))}
                </div>
            </div>

            <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
                <p>
                    © {new Date().getFullYear()} Nexus AI. All rights reserved.
                </p>

                <p>
                    Designed and founded by{" "}
                    <span className="text-white/70">Het</span>.
                </p>
            </div>
        </footer>
    );
}
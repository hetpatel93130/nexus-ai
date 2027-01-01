"use client";

import { NexusLogo } from "@/components/icons";
import Link from "next/link";

const navItems = [
    {
        name: "Features",
        href: "#features",
    },
    {
        name: "Capabilities",
        href: "#capabilities",
    },
    {
        name: "Founder",
        href: "#founder",
    },
];

export default function Navbar() {
    const scrollToSection = (id: string) => {
        const section = document.querySelector(id);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50">
            <div className="mx-auto max-w-7xl px-6 pt-6">
                <div className="flex h-16 items-center justify-between rounded-2xl border border-white/10 bg-[#090D1A]/80 px-6 backdrop-blur-xl">

                    {/* Logo */}

                    <button
                        onClick={() =>
                            window.scrollTo({
                                top: 0,
                                behavior: "smooth",
                            })
                        }
                        className="flex items-center gap-3"
                    >
                        <NexusLogo
                            variant="mark"
                            size="sm"
                            glow
                            animated
                            priority
                        />

                        <div className="text-left">
                            <h1 className="text-lg font-semibold text-white">
                                Nexus AI
                            </h1>

                            <p className="text-xs text-cyan-300">
                                Human Intelligence
                            </p>
                        </div>
                    </button>

                    {/* Navigation */}

                    <nav className="hidden items-center gap-8 md:flex">
                        {navItems.map((item) => (
                            <button
                                key={item.name}
                                onClick={() =>
                                    scrollToSection(item.href)
                                }
                                className="text-sm text-white/70 transition hover:text-cyan-300"
                            >
                                {item.name}
                            </button>
                        ))}
                    </nav>

                    {/* CTA */}
                    <Link href="/pro" className="text-sm font-medium text-cyan-200 hover:text-white">Nexus Pro</Link>

                    <Link
                        href="/chat"
                        className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-black transition duration-300 hover:bg-cyan-400"
                    >
                        Launch Nexus
                    </Link>
                </div>
            </div>
        </header>
    );
}
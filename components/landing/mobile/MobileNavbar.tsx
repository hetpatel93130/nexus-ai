"use client";

import { memo } from "react";
import Link from "next/link";

import { NexusLogo } from "@/components/icons";

import MobileContainer from "./components/MobileContainer";
import MobileGlassCard from "./components/MobileGlassCard";

function MobileNavbar() {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <header
            className="
                sticky
                top-0
                z-50

                pt-[max(0.75rem,env(safe-area-inset-top))]
            "
        >
            <MobileContainer className="pb-3 pt-3">
                <MobileGlassCard
                    className="
                        flex
                        h-[64px]
                        items-center
                        justify-between

                        rounded-2xl

                        border
                        border-white/10

                        bg-[#0B1220]/65

                        px-5

                        backdrop-blur-3xl

                        shadow-[0_10px_40px_rgba(0,0,0,0.28)]
                    "
                >
                    <button
                        onClick={scrollToTop}
                        className="
                            flex
                            items-center
                            gap-3

                            active:scale-[0.98]

                            transition-transform
                        "
                    >
                        <NexusLogo
                            variant="mark"
                            size="sm"
                            glow
                            animated
                            priority
                        />

                        <div className="text-left">
                            <h1
                                className="
                                    text-[17px]
                                    font-semibold
                                    tracking-[-0.02em]

                                    text-white
                                "
                            >
                                Nexus AI
                            </h1>

                            <p
                                className="
                                    mt-0.5

                                    text-[11px]

                                    tracking-[0.04em]

                                    text-cyan-300/90
                                "
                            >
                                Human Intelligence
                            </p>
                        </div>
                    </button>

                    <Link href="/pro" className="text-xs font-semibold text-cyan-200">Pro</Link>
                    <Link
                        href="/chat"
                        className="
                            flex
                            h-10
                            items-center
                            justify-center

                            rounded-xl

                            bg-cyan-400

                            px-5

                            text-[13px]
                            font-semibold

                            text-[#031017]

                            shadow-[0_6px_24px_rgba(34,211,238,0.30)]

                            transition-all
                            duration-300

                            active:scale-95
                        "
                    >
                        Launch
                    </Link>
                </MobileGlassCard>
            </MobileContainer>
        </header>
    );
}

export default memo(MobileNavbar);
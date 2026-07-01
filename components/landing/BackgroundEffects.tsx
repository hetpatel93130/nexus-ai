"use client";

export default function BackgroundEffects() {
    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Base */}
            <div className="absolute inset-0 bg-[#050816]" />

            {/* Aurora */}
            <div className="absolute -left-44 -top-40 h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-[120px]" />

            <div className="absolute right-[-160px] top-32 h-[520px] w-[520px] rounded-full bg-blue-500/15 blur-[120px]" />

            <div className="absolute bottom-[-180px] left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[140px]" />

            {/* Light */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 50% 20%, rgba(255,255,255,0.05), transparent 55%)",
                }}
            />

            {/* Grid */}
            <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: "52px 52px",
                }}
            />

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 h-56 w-full bg-gradient-to-t from-[#050816] to-transparent" />
        </div>
    );
}
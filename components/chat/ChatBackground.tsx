"use client";

export default function ChatBackground() {
    return (
        <div
            className="
                pointer-events-none
                absolute
                inset-0
                overflow-hidden
                -z-10
            "
        >
            {/* Cyan */}
            <div
                className="
                    absolute
                    -left-48
                    -top-48
                    h-[700px]
                    w-[700px]
                    rounded-full
                    bg-cyan-500/15
                    blur-[180px]
                "
            />

            {/* Blue */}
            <div
                className="
                    absolute
                    -bottom-56
                    -right-56
                    h-[650px]
                    w-[650px]
                    rounded-full
                    bg-blue-500/10
                    blur-[180px]
                "
            />

            {/* Purple */}
            <div
                className="
                    absolute
                    left-1/2
                    top-1/2
                    h-[500px]
                    w-[500px]
                    -translate-x-1/2
                    -translate-y-1/2
                    rounded-full
                    bg-purple-500/5
                    blur-[180px]
                "
            />

            {/* Ambient grid */}
            <div
                className="
                    absolute
                    inset-0
                    opacity-[0.03]
                    [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
                    [background-size:40px_40px]
                "
            />
        </div>
    );
}
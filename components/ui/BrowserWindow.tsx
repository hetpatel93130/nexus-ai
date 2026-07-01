"use client";

import { ReactNode } from "react";

interface BrowserWindowProps {
    title?: string;
    children: ReactNode;
}

export default function BrowserWindow({
    title = "Nexus Preview",
    children,
}: BrowserWindowProps) {
    return (
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#090D1A]/80 shadow-2xl">
            {/* Header */}

            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">

                <div className="flex items-center gap-2">

                    <div className="h-3 w-3 rounded-full bg-red-400" />

                    <div className="h-3 w-3 rounded-full bg-yellow-400" />

                    <div className="h-3 w-3 rounded-full bg-green-400" />

                </div>

                <p className="text-xs text-white/50">
                    {title}
                </p>

                <div className="w-14" />

            </div>

            <div className="p-8">
                {children}
            </div>
        </div>
    );
}
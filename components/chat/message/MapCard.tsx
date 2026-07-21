"use client";

import { MapPinned, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface MapCardProps {
    type: "directions" | "place";
    url: string;
    origin?: string;
    destination?: string;
    placeName?: string;
}

export function MapCard({
    type,
    url,
    origin,
    destination,
    placeName,
}: MapCardProps) {
    return (
        <motion.a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="
                mt-3
                block
                overflow-hidden
                rounded-2xl

                border
                border-cyan-400/20

                bg-white/5
                backdrop-blur-xl

                transition-all
                duration-300

                hover:border-cyan-400/40
                hover:bg-cyan-500/10
            "
        >
            <div className="flex items-start gap-4 p-4">

                <div
                    className="
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center

                        rounded-xl

                        bg-cyan-500/15
                        text-cyan-300
                    "
                >
                    <MapPinned className="h-6 w-6" />
                </div>

                <div className="min-w-0 flex-1">

                    <div className="font-semibold">
                        {type === "directions"
                            ? "Google Maps Route"
                            : placeName ?? "Google Maps"}
                    </div>

                    {origin && (
                        <div className="mt-2 text-sm text-neutral-300">
                            <span className="text-neutral-400">
                                From:
                            </span>{" "}
                            {origin}
                        </div>
                    )}

                    {destination && (
                        <div className="text-sm text-neutral-300">
                            <span className="text-neutral-400">
                                To:
                            </span>{" "}
                            {destination}
                        </div>
                    )}

                    <div
                        className="
                            mt-3
                            inline-flex
                            items-center
                            gap-2

                            rounded-full

                            bg-cyan-500/15

                            px-3
                            py-1.5

                            text-sm
                            font-medium
                            text-cyan-300
                        "
                    >
                        Open in Google Maps

                        <ExternalLink className="h-4 w-4" />
                    </div>

                </div>

            </div>
        </motion.a>
    );
}
"use client";

import { memo, useState } from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import NexusLogo from "@/components/icons/NexusLogo";
import MessageSources from "./message/MessageSources";
import { MapCard } from "./message/MapCard";
import { WeatherCard } from "./cards/WeatherCard";
import StreamingCursor from "./messages/StreamingCursor";
import ThinkingBubble from "../messages/ThinkingBubble";
import MarkdownRenderer from "./messages/markdown/MarkdownRenderer";
import CopyButton from "./CopyButton";
import RoutingPill from "./routing/RoutingPill";
import RoutingDetails from "./routing/RoutingDetails";
import { CalculatorCard } from "./cards/CalculatorCard";
import type { Message } from "@/types/chat";

interface MessageBubbleProps {
    message: Message;
    isMobile: boolean;
}
function MessageBubble({
    message,
    isMobile,
}: MessageBubbleProps) {
    const isUser = message.sender === "user";

    const routing = message.routing;

    const [routingOpen, setRoutingOpen] =
        useState(false);
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 12,
            }}

            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                type: "spring",
                stiffness: 260,
                damping: 24,
            }}
            className={`flex w-full ${isUser
                ? "justify-end"
                : "justify-start"
                }`}
        >
            <div
                className="w-full"
            >
                {/* Avatar */}



                {/* Content */}

                <div
                    className="
    group
    w-full
"
                >
                    {!isUser && (
                        <div
                            className="
        mb-2

        flex
        items-center
        gap-2

        w-full
    "
                        >
                            <div
                                className="
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-xl
            border
            border-violet-400/20
            bg-violet-500/10
        "
                            >
                                <NexusLogo className="h-5 w-5" />
                            </div>
                            <span
                                className="
                                    text-[12px]
sm:text-sm

                                    font-semibold

                                    text-white
                                "
                            >
                                Nexus
                            </span>

                            <span
                                className="
                                    rounded-full

                                    border
                                    border-cyan-500/20

                                    bg-cyan-500/10

                                    px-2
                                    py-0.5

                                    text-[10px]
sm:text-[11px]
font-medium

                                    

                                    uppercase

                                    tracking-wide

                                    text-cyan-300
                                "
                            >
                                Alpha 2.0
                            </span>
                        </div>
                    )}

                    {/* Message Card */}

                    <div
                        className={`
        self-stretch

        w-full
        flex-1
        min-w-0
        max-w-none

        [transform:translateZ(0)]
        [backface-visibility:hidden]

        overflow-hidden

        rounded-[26px]
        sm:rounded-[30px]

        border

        backdrop-blur-2xl

        shadow-[0_8px_26px_rgba(0,0,0,0.18)]
        sm:shadow-[0_12px_40px_rgba(0,0,0,0.22)]

        transition-[border-color,box-shadow,transform]
        duration-300

        sm:hover:-translate-y-0.5

        ${isUser
                                ? "border-cyan-300/25 bg-gradient-to-br from-cyan-500/10 to-cyan-500/5"
                                : "border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02]"
                            }
    `}
                    >
                        <div
                            className="
        min-w-0
        px-3
py-3

sm:px-6
sm:py-5
                            "
                        >

                            {/* USER */}

                            {isUser ? (
                                <p
                                    className="
                whitespace-pre-wrap
                break-words

                text-[16px]

leading-[1.7]
sm:leading-7

sm:text-[15px]
                

                text-white
            "
                                >
                                    {message.message}
                                </p>
                            ) : message.status === "thinking" ? (
                                <ThinkingBubble />
                            ) : (
                                <div className="space-y-3">
                                    {message.image && (
                                        <img
                                            src={
                                                message.image.url ??
                                                `data:${["image/png","image/jpeg","image/webp"].includes(message.image.mediaType??"")?message.image.mediaType:"image/png"};base64,${message.image.base64}`
                                            }
                                            alt="Generated by Nexus AI"
                                            className="
                        mb-3
                        sm:mb-4

                        w-full

                        rounded-[22px]

                        border
                        border-white/10
                    "
                                        />
                                    )}

                                    {message.image?.base64&&<a download={`nexus-image.${message.image.mediaType==="image/jpeg"?"jpg":message.image.mediaType==="image/webp"?"webp":"png"}`} href={`data:${["image/png","image/jpeg","image/webp"].includes(message.image.mediaType??"")?message.image.mediaType:"image/png"};base64,${message.image.base64}`} className="inline-flex rounded-lg border border-white/15 px-3 py-2 text-xs text-cyan-200">Download image</a>}
                                    <MarkdownRenderer
                                        content={message.message}
                                    />

                                    <MessageSources
                                        sources={message.routing?.sources}
                                    />

                                    {message.routing?.weather && (
                                        <WeatherCard
                                            weather={message.routing.weather}
                                        />
                                    )}

                                    {message.routing?.calculator && (
                                        <CalculatorCard
                                            calculator={message.routing.calculator}
                                        />
                                    )}

                                    {message.routing?.maps && (
                                        <MapCard
                                            type={message.routing.maps.type}
                                            url={message.routing.maps.url}
                                            origin={message.routing.maps.origin}
                                            destination={message.routing.maps.destination}
                                            placeName={message.routing.maps.placeName}
                                        />
                                    )}

                                    {message.status !== "complete" &&
                                        message.status !== "error" && (
                                            <StreamingCursor />
                                        )}

                                    {routing &&
                                        message.status === "complete" && (
                                            <>
                                                <RoutingPill
                                                    provider={routing.provider}
                                                    model={routing.model}
                                                    expanded={routingOpen}
                                                    onToggle={() =>
                                                        setRoutingOpen(
                                                            (value) => !value
                                                        )
                                                    }
                                                />

                                                <RoutingDetails
                                                    open={routingOpen}
                                                    routing={routing}
                                                />
                                            </>
                                        )}
                                </div>
                            )}
                        </div>
                    </div>
                    {/* COPY */}

                    {!isUser &&
                        message.status === "complete" && (
                            <div
                                className="
                                    mt-2.5
                                    sm:mt-2
opacity-100

sm:opacity-0

sm:group-hover:opacity-100

transition-opacity

duration-200

                                   
                                "
                            >
                                <CopyButton
                                    text={message.message}
                                    label="Copy"
                                />
                            </div>
                        )}
                </div>
            </div>
        </motion.div>
    );
}

export default memo(
    MessageBubble,
    (prev, next) =>
        prev.isMobile === next.isMobile &&
        prev.message === next.message
);
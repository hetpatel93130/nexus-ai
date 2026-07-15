"use client";

import { memo, useState } from "react";
import { motion } from "framer-motion";
import {
    Bot,
    User,
} from "lucide-react";
import MobileMarkdownRenderer from "./messages/mobile/MobileMarkdownRenderer";

import StreamingCursor from "./messages/StreamingCursor";
import ThinkingBubble from "../messages/ThinkingBubble";
import MarkdownRenderer from "./MarkdownRenderer";
import CopyButton from "./CopyButton";
import RoutingPill from "./routing/RoutingPill";
import RoutingDetails from "./routing/RoutingDetails";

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
                className={`
                    flex
                    w-full

max-w-full

sm:max-w-[92%]

lg:max-w-[88%]

                    gap-2
                    sm:gap-4

                    ${isUser
                        ? "flex-row-reverse"
                        : ""
                    }
                `}
            >
                {/* Avatar */}

                <div
                    className={`
                        mt-1

                        flex

h-10
w-10
sm:h-10
sm:w-10
                        items-center
                        justify-center

                       rounded-2xl
                        sm:rounded-2xl

                        border

                        backdrop-blur-2xl

                        ${isUser
                            ? "border-cyan-300/25 bg-cyan-500/10 text-cyan-300"
                            : "border-violet-400/20 bg-violet-500/10 text-violet-300"
                        }
                    `}
                >
                    {isUser ? (
                        <User
                            className="
                               h-3.5 w-3.5

                                sm:h-5
                                sm:w-5
                            "
                        />
                    ) : (
                        <Bot
                            className="
                                h-4
                                w-4

                                sm:h-5
                                sm:w-5
                            "
                        />
                    )}
                </div>

                {/* Content */}

                <div
                    className={`
                        group

                        flex
                        flex-1
                        flex-col

                        ${isUser
                            ? "items-end"
                            : "items-start"
                        }
                    `}
                >
                    {!isUser && (
                        <div
                            className="
                               mb-1.5
                                sm:mb-2

                                flex
                                items-center
                                gap-2.5

                                px-1
sm:px-2
                            "
                        >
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
                            w-full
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
    px-4
py-4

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
                                                `data:image/png;base64,${message.image.base64}`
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

                                    {isMobile ? (
                                        <MobileMarkdownRenderer
                                            content={message.message}
                                        />
                                    ) : (
                                        <MarkdownRenderer
                                            content={message.message}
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
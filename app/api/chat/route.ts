import { NextResponse } from "next/server";

import { chatService } from "@/lib/chat/service";

import type { ChatMessage } from "@/lib/ai";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const messages: ChatMessage[] = Array.isArray(body.messages)
            ? body.messages
            : [];

        if (messages.length === 0) {
            return NextResponse.json(
                {
                    message: "Message is required.",
                },
                {
                    status: 400,
                }
            );
        }

        const response =
            await chatService.sendConversation(
                messages
            );

        return NextResponse.json({
            message: response.text,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                message:
                    "Something went wrong while contacting Nexus AI.",
            },
            {
                status: 500,
            }
        );
    }
}
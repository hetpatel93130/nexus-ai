import { chatService } from "@/lib/chat/service";

import type { ChatMessage } from "@/lib/ai";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const messages: ChatMessage[] = Array.isArray(body.messages)
            ? body.messages
            : [];

        if (messages.length === 0) {
            return new Response(
                "Message is required.",
                {
                    status: 400,
                }
            );
        }

        const stream =
            chatService.streamConversation(
                messages
            );

        return new Response(stream, {
            headers: {
                "Content-Type":
                    "text/plain; charset=utf-8",

                "Cache-Control":
                    "no-cache",

                Connection:
                    "keep-alive",
            },
        });
    } catch (error) {
        console.error("API ERROR:", error);

        return new Response(
            error instanceof Error ? error.message : "Unknown error",
            {
                status: 500,
            }
        );
    }
}
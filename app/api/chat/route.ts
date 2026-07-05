import { AttachmentMapper } from "@/lib/ai/attachments/AttachmentMapper";
import { chatService } from "@/lib/chat/service";

import type {
    ChatMessage,
    ImageAttachment,
} from "@/lib/ai";

export async function POST(request: Request) {
    try {
        const contentType =
            request.headers.get("content-type") ?? "";

        let messages: ChatMessage[] = [];
        let images: ImageAttachment[] = [];

        if (contentType.includes("application/json")) {
            const body = await request.json();

            messages = Array.isArray(body.messages)
                ? body.messages
                : [];
        } else {
            const formData = await request.formData();

            const rawMessages =
                formData.get("messages");

            if (typeof rawMessages !== "string") {
                return new Response(
                    "Messages are required.",
                    {
                        status: 400,
                    }
                );
            }

            messages = JSON.parse(rawMessages);

            const files = formData
                .getAll("files")
                .filter(
                    (value): value is File =>
                        value instanceof File
                );

            images =
                await AttachmentMapper.fromFiles(
                    files
                );
        }

        const stream =
            chatService.streamConversation(
                messages,
                images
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
            error instanceof Error
                ? error.message
                : "Unknown error",
            {
                status: 500,
            }
        );
    }
}
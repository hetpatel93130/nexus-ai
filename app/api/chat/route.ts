import { AttachmentMapper } from "@/lib/ai/attachments/AttachmentMapper";
import { chatService } from "@/lib/chat/service";
import type { Document } from "@/lib/ai/documents/types/Document";

import type {
    ChatMessage,
    ImageAttachment,
} from "@/lib/ai";
const MAX_FILE_SIZE = 20 * 1024 * 1024;

const ALLOWED_TYPES = [
    "image/",
    "application/pdf",
    "text/",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function POST(request: Request) {
    try {


        const contentType =
            request.headers.get("content-type") ?? "";



        let messages: ChatMessage[] = [];
        let images: ImageAttachment[] = [];
        let documents: Document[] = [];
        let location:
            | {
                latitude: number;
                longitude: number;
            }
            | undefined;

        if (contentType.includes("application/json")) {
            const body = await request.json();

            if (!Array.isArray(body.messages)) {
                return new Response(
                    "Messages must be an array.",
                    {
                        status: 400,
                    }
                );
            }

            messages = body.messages;
            if (body.location) {
                location = body.location;
            }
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

            try {
                messages = JSON.parse(rawMessages);
                const rawLocation = formData.get("location");

                if (typeof rawLocation === "string") {
                    location = JSON.parse(rawLocation);
                }
            } catch {
                return new Response(
                    "Invalid messages payload.",
                    {
                        status: 400,
                    }
                );
            }

            if (!Array.isArray(messages)) {
                return new Response(
                    "Messages must be an array.",
                    {
                        status: 400,
                    }
                );
            }

            const files = formData
                .getAll("files")
                .filter(
                    (value): value is File =>
                        value instanceof File
                );

            for (const file of files) {

                if (file.size > MAX_FILE_SIZE) {
                    return new Response(
                        `${file.name} exceeds the 20 MB limit.`,
                        {
                            status: 400,
                        }
                    );
                }

                const allowed =
                    ALLOWED_TYPES.some(type =>
                        file.type.startsWith(type)
                    );

                if (!allowed) {
                    return new Response(
                        `${file.name} is not a supported file type.`,
                        {
                            status: 400,
                        }
                    );
                }
            }

            const attachments =
                await AttachmentMapper.fromFiles(
                    files
                );


            images = attachments.images;

            documents =
                attachments.documents;
        }

        const stream =
            chatService.streamConversation(
                messages,
                images,
                documents,
                location
            );

        return new Response(stream, {
            status: 200,
            headers: {
                "Content-Type": "text/event-stream; charset=utf-8",
                "Cache-Control": "no-cache, no-transform",
                "Connection": "keep-alive",
                "X-Accel-Buffering": "no",
            },
        });
    } catch (error) {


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
import { AttachmentMapper } from "@/lib/ai/attachments/AttachmentMapper";
import { chatService } from "@/lib/chat/service";
import { getCurrentSession } from "@/lib/server/auth";
import { validateChatInput } from "@/lib/server/chat/validateChatInput";
import type { Document } from "@/lib/ai/documents/types/Document";

import type {
    ChatMessage,
    ImageAttachment,
} from "@/lib/ai";
const MAX_FILE_SIZE = 20 * 1024 * 1024;
const MAX_TOTAL_FILE_SIZE = 20 * 1024 * 1024;
const MAX_FILES = 8;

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
            let body;
            try { body = await request.json(); } catch {
                return new Response("Invalid JSON.", { status: 400 });
            }
            if (!body || typeof body !== "object") return new Response("Invalid request.", { status: 400 });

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

            const invalid = validateChatInput(messages, location);
            if (invalid) return new Response(invalid, { status: 400 });
            if (files.length > MAX_FILES || files.reduce((total, file) => total + file.size, 0) > MAX_TOTAL_FILE_SIZE) {
                return new Response("Attachments exceed the total upload limit.", { status: 413 });
            }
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

        const invalid = validateChatInput(messages, location);
        if (invalid) return new Response(invalid, { status: 400 });
        let userId: string | undefined;
        // Guest access is retained. Memory is optional and scoped to an authenticated account.
        try {
            const session = await getCurrentSession();
            if (session?.user?.email) {
                const { prisma } = await import("@/lib/prisma");
                const user = await prisma.user.findUnique({
                    where: { email: session.user.email }, select: { id: true },
                });
                userId = user?.id;
            }
        } catch {
            // Memory/session lookup failure does not disclose data or grant authenticated identity.
        }
        const stream =
            chatService.streamConversation(
                messages,
                images,
                documents,
                location,
                userId,
                request.signal
            );

        return new Response(stream, {
            status: 200,
            headers: {
                "Content-Type": "application/x-ndjson; charset=utf-8",
                "Cache-Control": "no-cache, no-transform",
                "Connection": "keep-alive",
                "X-Accel-Buffering": "no",
            },
        });
    } catch (error) {


        return new Response(
            "Nexus could not process this request.",
            {
                status: 500,
            }
        );
    }
}
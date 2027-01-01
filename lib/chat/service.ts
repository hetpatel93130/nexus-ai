import { aiManager } from "@/lib/ai";
import { toReadableStream } from "@/lib/ai/stream";

import type {
    AIResponse,
    ChatMessage,
    ImageAttachment,
} from "@/lib/ai";

import type { Document } from "@/lib/ai/documents/types/Document";

export class ChatService {
    async sendMessage(
        message: string,
        history: ChatMessage[] = []
    ): Promise<AIResponse> {
        const messages: ChatMessage[] = [
            ...history,
            {
                role: "user",
                content: message,
            },
        ];

        return aiManager.generate({
            messages,
        });
    }

    async sendConversation(
        messages: ChatMessage[],
        images: ImageAttachment[] = [],
        documents: Document[] = [],
        location?: {
            latitude: number;
            longitude: number;
        },
        userId?: string
    ): Promise<AIResponse> {
        return aiManager.generate({
            messages,
            images,
            documents,
            location,
            userId,
        });
    }

    streamMessage(
        message: string,
        history: ChatMessage[] = []
    ): ReadableStream<Uint8Array> {
        const messages: ChatMessage[] = [
            ...history,
            {
                role: "user",
                content: message,
            },
        ];

        const stream = aiManager.generateStream({
            messages,
        });

        return toReadableStream(stream);
    }

    streamConversation(
        messages: ChatMessage[],
        images: ImageAttachment[] = [],
        documents: Document[] = [],
        location?: {
            latitude: number;
            longitude: number;
        },
        userId?: string,
        signal?: AbortSignal,
        imageAdmission = false
    ): ReadableStream<Uint8Array> {
        const cancellation = new AbortController();
        const stream = aiManager.generateStream({
            messages,
            images,
            documents,
            location,
            userId,
            imageAdmission,
            signal: signal ? AbortSignal.any([signal, cancellation.signal]) : cancellation.signal,
        });

        return toReadableStream(stream, reason => cancellation.abort(reason));
    }
}

export const chatService = new ChatService();
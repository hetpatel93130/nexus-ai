import { aiManager } from "@/lib/ai";
import { toReadableStream } from "@/lib/ai/stream";
import type { StreamEvent } from "@/lib/ai/stream";



import type {
    AIResponse,
    ChatMessage,
    ImageAttachment,
} from "@/lib/ai";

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
        images: ImageAttachment[] = []
    ): Promise<AIResponse> {
        return aiManager.generate({
            messages,
            images,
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
        images: ImageAttachment[] = []
    ): ReadableStream<Uint8Array> {
        const stream = aiManager.generateStream({
            messages,
            images,
        });

        return toReadableStream(stream);
    }
}

export const chatService = new ChatService();
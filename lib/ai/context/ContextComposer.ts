import type { GenerateOptions } from "../types";
import { contextBuilder } from "../memory/ContextBuilder";
import { documentPromptBuilder } from "../documents/DocumentPromptBuilder";

export interface ChatMessage {
    role: "system" | "user" | "assistant";
    content: string;
}

export class ContextComposer {

    async compose(
        options: GenerateOptions
    ): Promise<ChatMessage[]> {

        const latestUserMessage =
            [...options.messages]
                .reverse()
                .find(m => m.role === "user")
                ?.content ?? "";

        const now = new Date();

        const memoryContext =
            options.userId
                ? await contextBuilder.build(
                    options.userId,
                    latestUserMessage
                )
                : "";

        const systemLines = [

            "You are Nexus AI.",

            "",

            "Current Date:",

            now.toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Kolkata",
            }),

            "",

            "Current Time:",

            now.toLocaleTimeString("en-IN", {
                timeZone: "Asia/Kolkata",
            }),

            "",

            memoryContext,
        ];

        if (
            options.documents &&
            options.documents.length
        ) {

            systemLines.push(
                documentPromptBuilder.build(
                    options.documents
                )
            );
        }

        return [

            {
                role: "system",
                content: systemLines
                    .filter(Boolean)
                    .join("\n\n"),
            },

            ...options.messages,

        ];
    }
}

export const contextComposer =
    new ContextComposer();
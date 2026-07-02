import { SYSTEM_PROMPT } from "./prompts/system";

import type {
    ChatMessage,
    GenerateOptions,
} from "./types";

export class ConversationEngine {
    build(
        options: GenerateOptions
    ): GenerateOptions {
        const messages: ChatMessage[] = [
            {
                role: "system",
                content: SYSTEM_PROMPT,
            },

            ...options.messages,
        ];

        return {
            ...options,
            messages,
        };
    }
}

export const conversation =
    new ConversationEngine();
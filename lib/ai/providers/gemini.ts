import { GoogleGenAI } from "@google/genai";

import { BaseAIProvider } from "../provider";

import type {
    AIResponse,
    GenerateOptions,
} from "../types";

const client = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
});

export class GeminiProvider extends BaseAIProvider {
    readonly name = "gemini";

    async generate(
        options: GenerateOptions
    ): Promise<AIResponse> {
        if (!options.model) {
            throw new Error(
                "GeminiProvider requires options.model."
            );
        }

        const response =
            await client.models.generateContent({
                model: options.model,

                contents: options.messages.map(
                    (message) => ({
                        role:
                            message.role === "assistant"
                                ? "model"
                                : "user",

                        parts: [
                            {
                                text: message.content,
                            },
                        ],
                    })
                ),

                config: {
                    temperature:
                        options.temperature ?? 0.7,

                    maxOutputTokens:
                        options.maxTokens ?? 2048,
                },
            });

        return {
            text:
                response.text?.trim() ??
                "No response generated.",
        };
    }

    async *generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string> {
        if (!options.model) {
            throw new Error(
                "GeminiProvider requires options.model."
            );
        }

        const stream =
            await client.models.generateContentStream({
                model: options.model,

                contents: options.messages.map(
                    (message) => ({
                        role:
                            message.role === "assistant"
                                ? "model"
                                : "user",

                        parts: [
                            {
                                text: message.content,
                            },
                        ],
                    })
                ),

                config: {
                    temperature:
                        options.temperature ?? 0.7,

                    maxOutputTokens:
                        options.maxTokens ?? 2048,
                },
            });

        for await (const chunk of stream) {
            const text = chunk.text;

            if (text) {
                yield text;
            }
        }
    }
}
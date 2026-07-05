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

    private buildContents(options: GenerateOptions) {
        return options.messages.map((message, index) => {
            const parts: Array<
                | { text: string }
                | {
                    inlineData: {
                        mimeType: string;
                        data: string;
                    };
                }
            > = [
                    {
                        text: message.content,
                    },
                ];

            // Attach uploaded images to the latest user message.
            if (
                message.role === "user" &&
                index === options.messages.length - 1 &&
                options.images?.length
            ) {
                for (const image of options.images) {
                    parts.push({
                        inlineData: {
                            mimeType: image.mimeType,
                            data: image.data,
                        },
                    });
                }
            }

            return {
                role:
                    message.role === "assistant"
                        ? "model"
                        : "user",
                parts,
            };
        });
    }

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

                contents: this.buildContents(options),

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

                contents: this.buildContents(options),

                config: {
                    temperature:
                        options.temperature ?? 0.7,

                    maxOutputTokens:
                        options.maxTokens ?? 2048,
                },
            });

        for await (const chunk of stream) {
            if (chunk.text) {
                yield chunk.text;
            }
        }
    }
}
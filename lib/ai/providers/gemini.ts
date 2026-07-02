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
        const response =
            await client.models.generateContent({
                model: "gemini-2.5-flash",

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
        const stream =
            await client.models.generateContentStream({
                model: "gemini-2.5-flash",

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

            console.log("GEMINI CHUNK:", JSON.stringify(text));

            if (text) {
                yield text;
            }
        }
    }
}
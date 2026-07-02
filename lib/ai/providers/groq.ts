import OpenAI from "openai";

import { BaseAIProvider } from "../provider";

import type {
    AIResponse,
    GenerateOptions,
} from "../types";

const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY!,
    baseURL: "https://api.groq.com/openai/v1",
});

export class GroqProvider extends BaseAIProvider {
    readonly name = "groq";

    private readonly model =
        "llama-3.3-70b-versatile";

    async generate(
        options: GenerateOptions
    ): Promise<AIResponse> {
        const response =
            await client.chat.completions.create({
                model: this.model,

                messages: options.messages,

                temperature:
                    options.temperature ?? 0.7,

                max_tokens:
                    options.maxTokens ?? 2048,
            });

        return {
            text:
                response.choices[0]?.message
                    ?.content ??
                "No response generated.",
        };
    }

    async *generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string> {
        const stream =
            await client.chat.completions.create({
                model: this.model,

                messages: options.messages,

                temperature:
                    options.temperature ?? 0.7,

                max_tokens:
                    options.maxTokens ?? 2048,

                stream: true,
            });

        for await (const chunk of stream) {
            const text =
                chunk.choices[0]?.delta
                    ?.content;

            if (text) {
                yield text;
            }
        }
    }
}
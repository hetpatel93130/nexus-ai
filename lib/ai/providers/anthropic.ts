import Anthropic from "@anthropic-ai/sdk";

import { BaseAIProvider } from "../provider";

import type {
    AIResponse,
    GenerateOptions,
} from "../types";

const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY!,
});

export class AnthropicProvider
    extends BaseAIProvider {

    readonly name = "anthropic";

    async generate(
        options: GenerateOptions
    ): Promise<AIResponse> {

        if (!options.model) {
            throw new Error(
                "AnthropicProvider requires options.model."
            );
        }

        const response =
            await client.messages.create({
                model: options.model,

                max_tokens:
                    options.maxTokens ?? 4096,

                temperature:
                    options.temperature ?? 0.7,

                messages:
                    options.messages.map(
                        (m) => ({
                            role:
                                m.role === "assistant"
                                    ? "assistant"
                                    : "user",

                            content: m.content,
                        })
                    ),
            });

        const first =
            response.content.find(
                (item) => item.type === "text"
            );

        return {
            text:
                first?.type === "text"
                    ? first.text
                    : "",
        };
    }

    async *generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string> {

        const response =
            await this.generate(
                options
            );

        yield response.text;
    }
}
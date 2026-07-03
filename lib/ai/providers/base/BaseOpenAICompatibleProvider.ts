import OpenAI from "openai";

import { BaseAIProvider } from "../../provider";

import type {
    AIResponse,
    GenerateOptions,
} from "../../types";

interface BaseOpenAICompatibleProviderOptions {
    providerName: string;
    apiKey: string;
    baseURL: string;
    headers?: Record<string, string>;
}

export abstract class BaseOpenAICompatibleProvider extends BaseAIProvider {
    readonly name: string;

    protected readonly client: OpenAI;

    constructor(options: BaseOpenAICompatibleProviderOptions) {
        super();

        this.name = options.providerName;

        this.client = new OpenAI({
            apiKey: options.apiKey,
            baseURL: options.baseURL,
            defaultHeaders: options.headers,
        });
    }

    async generate(
        options: GenerateOptions
    ): Promise<AIResponse> {

        if (!options.model) {
            throw new Error(
                `${this.name} requires options.model.`
            );
        }

        const response =
            await this.client.chat.completions.create({
                model: options.model,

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

            metadata: {
                provider: this.name,
                model: options.model,
                apiModel: options.model,
            },
        };
    }

    async *generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string> {

        if (!options.model) {
            throw new Error(
                `${this.name} requires options.model.`
            );
        }

        const stream =
            await this.client.chat.completions.create({
                model: options.model,

                messages: options.messages,

                temperature:
                    options.temperature ?? 0.7,

                max_tokens:
                    options.maxTokens ?? 2048,

                stream: true,
            });

        for await (const chunk of stream) {

            const text =
                chunk.choices[0]?.delta?.content;

            if (text) {
                yield text;
            }
        }
    }
}
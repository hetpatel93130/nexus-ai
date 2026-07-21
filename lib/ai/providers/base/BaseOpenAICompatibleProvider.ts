import OpenAI from "openai";

import { BaseAIProvider } from "../../provider";
import { MessageBuilder } from "./MessageBuilder";
import { ModelUnavailableError } from "../../orchestrator/runtime/errors/ModelUnavailableError";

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

        console.log("========== GENERATE ==========");
        console.log("Model:", options.model);
        console.log("Images:", options.images?.length ?? 0);
        console.log(
            JSON.stringify(
                MessageBuilder.build(options),
                null,
                2
            )
        );

        let response;

        try {
            response =
                await this.client.chat.completions.create({
                    model: options.model,

                    messages: MessageBuilder.build(options),

                    temperature:
                        options.temperature ?? 0.7,

                    max_tokens:
                        options.maxTokens ?? 1024,
                });
        } catch (error) {

            console.error("\n========== PROVIDER ERROR ==========");
            console.error("Provider:", this.name);
            console.error("Model:", options.model);
            console.error(error);

            const message =
                error instanceof Error
                    ? error.message.toLowerCase()
                    : "";

            if (
                message.includes("404") ||
                message.includes("no endpoints found") ||
                message.includes("model not found") ||
                message.includes("unknown model") ||
                message.includes("endpoint not found")
            ) {
                throw new ModelUnavailableError(
                    error instanceof Error
                        ? error.message
                        : "Model unavailable."
                );
            }

            throw error;
        }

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

        console.log("========== STREAM ==========");
        console.log(
            "Documents:",
            options.documents?.length ?? 0
        );
        console.log("Model:", options.model);
        console.log("Images:", options.images?.length ?? 0);
        console.log(
            JSON.stringify(
                MessageBuilder.build(options),
                null,
                2
            )
        );
        try {
            const stream =
                await this.client.chat.completions.create({
                    model: options.model,

                    messages: MessageBuilder.build(options),

                    temperature:
                        options.temperature ?? 0.7,

                    max_tokens:
                        options.maxTokens ?? 1024,

                    stream: true,
                });

            let emittedContent = false;

            for await (const chunk of stream) {
                console.log(
                    "STREAM CHUNK:",
                    JSON.stringify(chunk, null, 2)
                );

                const delta = chunk.choices?.[0]?.delta;

                if (delta?.content) {
                    emittedContent = true;
                    yield delta.content;
                }
            }

            if (!emittedContent) {
                throw new ModelUnavailableError(
                    `${options.model} produced no visible output.`
                );
            }
        } catch (error) {

            console.error("\n========== PROVIDER STREAM ERROR ==========");
            console.error("Provider:", this.name);
            console.error("Model:", options.model);
            console.error(error);

            const message =
                error instanceof Error
                    ? error.message.toLowerCase()
                    : "";

            if (
                message.includes("404") ||
                message.includes("no endpoints found") ||
                message.includes("model not found") ||
                message.includes("unknown model") ||
                message.includes("endpoint not found")
            ) {
                throw new ModelUnavailableError(
                    error instanceof Error
                        ? error.message
                        : "Model unavailable."
                );
            }

            throw error;
        }
    }
}

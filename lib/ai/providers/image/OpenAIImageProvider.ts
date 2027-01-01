import OpenAI from "openai";

import { BaseImageProvider } from "./BaseImageProvider";

import type {
    GenerateImageOptions,
    ImageResult,
} from "../../image/types";

export class OpenAIImageProvider extends BaseImageProvider {
    readonly name = "openai-image";

    async generate(
        options: GenerateImageOptions
    ): Promise<ImageResult> {
        const apiKey = process.env.OPENAI_API_KEY;

        if (!apiKey) {
            throw new Error(
                "OPENAI_API_KEY is required for image generation."
            );
        }

        const client = new OpenAI({
            apiKey,
            maxRetries: 0,
            timeout: 120_000,
        });

        const model = options.model;
        if(!model)throw new Error("A reviewed image model is required.");
        const response = await client.images.generate({
            model,
            n: 1,
            prompt: options.prompt,
            size: options.size ?? "1024x1024",
            quality: options.quality ?? "medium",
            background:
                options.background ?? "opaque",
        }, { signal: options.signal });

        if (!response.data?.[0]?.url && !response.data?.[0]?.b64_json) {
            throw new Error("Image generation returned no image.");
        }
        return {
            apiModel: model,
            provider: "openai",
            mediaType: "image/png",
            url: response.data?.[0]?.url,
            b64: response.data?.[0]?.b64_json,
            revisedPrompt:
                response.data?.[0]?.revised_prompt,
        };
    }
}
import OpenAI from "openai";


import { BaseImageProvider } from "./BaseImageProvider";

import type {
    GenerateImageOptions,
    ImageResult,
} from "../../image/types";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
});

export class OpenAIImageProvider extends BaseImageProvider {
    readonly name = "openai-image";

    async generate(
        options: GenerateImageOptions
    ): Promise<ImageResult> {
        const response =
            await client.images.generate({
                model: "gpt-image-1",
                prompt: options.prompt,
                size: options.size ?? "1024x1024",
                quality: options.quality ?? "high",
                background:
                    options.background ?? "opaque",
            });

        return {
            url: response.data?.[0]?.url,
            b64: response.data?.[0]?.b64_json,
            revisedPrompt:
                response.data?.[0]?.revised_prompt,
        };
    }
}
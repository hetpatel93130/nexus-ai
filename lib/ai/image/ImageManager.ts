import { resolveImageOptions } from "./ImagePolicy";
import { OpenAIImageProvider } from "../providers/image/OpenAIImageProvider";

import type {
    GenerateImageOptions,
    ImageResult,
} from "./types";

export class ImageManager {
    constructor(
        private readonly provider =
            new OpenAIImageProvider()
    ) { }

    generate(
        options: GenerateImageOptions
    ): Promise<ImageResult> {
        return this.provider.generate(resolveImageOptions(options));
    }
}

export const imageManager =
    new ImageManager();
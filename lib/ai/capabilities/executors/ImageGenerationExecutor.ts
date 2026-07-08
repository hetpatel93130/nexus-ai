import { imageManager } from "@/lib/ai/image/ImageManager";

import type {
    GenerateImageOptions,
    ImageResult,
} from "@/lib/ai/image/types";

export class ImageGenerationExecutor {
    execute(
        options: GenerateImageOptions
    ): Promise<ImageResult> {
        return imageManager.generate(options);
    }
}

export const imageGenerationExecutor =
    new ImageGenerationExecutor();
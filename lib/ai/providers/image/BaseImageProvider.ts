import type {
    GenerateImageOptions,
    ImageResult,
} from "@/lib/ai/image/types";

export abstract class BaseImageProvider {
    abstract readonly name: string;

    abstract generate(
        options: GenerateImageOptions
    ): Promise<ImageResult>;
}

import { configuredImageCatalog, selectImageProfile } from "./ImageCatalog";
import { resolveImageOptions } from "./ImagePolicy";
import { OpenRouterImageProvider } from "../providers/image/OpenRouterImageProvider";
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

    async generate(options: GenerateImageOptions): Promise<ImageResult> {
        const resolved=resolveImageOptions(options);
        const selected=selectImageProfile(resolved,configuredImageCatalog(),Number(process.env.NEXUS_MAX_IMAGE_USD??"0.10"));
        const adapter=selected.profile.provider==="openai"?this.provider:new OpenRouterImageProvider(selected.profile);
        const result=await adapter.generate({...resolved,model:selected.profile.apiModel});
        return {...result,quotedCostUSD:selected.price};
    }
}

export const imageManager =
    new ImageManager();
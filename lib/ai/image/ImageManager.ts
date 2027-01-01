import { parseImageCatalog, selectImageProfile } from "./ImageCatalog";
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

    async generate(options: GenerateImageOptions): Promise<ImageResult> {
        const resolved=resolveImageOptions(options);
        const raw=process.env.NEXUS_IMAGE_CATALOG_JSON;
        if(!raw)throw new Error("Reviewed image model pricing must be configured before generation.");
        const selected=selectImageProfile(resolved,parseImageCatalog(raw),Number(process.env.NEXUS_MAX_IMAGE_USD??"0.10"));
        const result=await this.provider.generate({...resolved,model:selected.profile.apiModel});
        return {...result,quotedCostUSD:selected.price};
    }
}

export const imageManager =
    new ImageManager();
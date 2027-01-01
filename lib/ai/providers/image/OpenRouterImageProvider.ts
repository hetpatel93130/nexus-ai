import { BaseImageProvider } from "./BaseImageProvider";
import type { GenerateImageOptions, ImageResult } from "../../image/types";
import type { ImageProfile } from "../../image/ImageCatalog";

export class OpenRouterImageProvider extends BaseImageProvider {
    readonly name="openrouter-image";
    constructor(private readonly profile:ImageProfile,private readonly request:typeof fetch=fetch) {super();}
    async generate(options:GenerateImageOptions):Promise<ImageResult> {
        const key=process.env.OPENROUTER_API_KEY;
        if(!key)throw new Error("OPENROUTER_API_KEY is required for image generation.");
        const size=options.size??"1024x1024";
        const aspect_ratio=size==="1536x1024"?"3:2":size==="1024x1536"?"2:3":"1:1";
        const quality=options.quality??"medium";
        const settings=this.profile.provider==="openrouter-gemini"
            ? {resolution:quality==="high"?"2K":"1K",aspect_ratio}
            : {size,quality,output_format:"png"};
        const signal=options.signal?AbortSignal.any([options.signal,AbortSignal.timeout(120000)]):AbortSignal.timeout(120000);
        const response=await this.request("https://openrouter.ai/api/v1/images",{
            method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json","X-Title":"Nexus AI"},
            signal,body:JSON.stringify({model:this.profile.apiModel,prompt:options.prompt,n:1,
                response_format:"b64_json",background:options.background??"opaque",...settings}),
        });
        if(!response.ok)throw new Error(`Image provider returned HTTP ${response.status}.`);
        const data=await response.json();
        const image=data.data?.[0];
        if(data.data?.length!==1||!image||typeof image.b64_json!=="string"||!image.b64_json.length||
            image.b64_json.length>24_000_000||!/^[a-zA-Z0-9+/]+={0,2}$/.test(image.b64_json))
            throw new Error("Image provider returned an invalid image.");
        // Gemini may use JPEG; the result contract must not pretend that it is PNG.
        const mediaType=image.media_type;
        if(mediaType!==undefined&&!["image/png","image/jpeg","image/webp"].includes(mediaType))
            throw new Error("Unsupported generated image format.");
        const actualCostUSD=Number.isFinite(data.usage?.cost)&&data.usage.cost>=0?data.usage.cost:undefined;
        return {apiModel:this.profile.apiModel,provider:"openrouter",b64:image.b64_json,mediaType,actualCostUSD};
    }
}

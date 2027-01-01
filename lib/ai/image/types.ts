export interface GenerateImageOptions {
    prompt: string;
    signal?: AbortSignal;
    model?: string;

    size?:
    | "1024x1024"
    | "1024x1536"
    | "1536x1024";

    quality?: "low" | "medium" | "high";

    background?: "transparent" | "opaque";
}

export interface ImageResult {
    apiModel?: string;
    quotedCostUSD?: number;
    provider?: string;
    mediaType?: string;
    actualCostUSD?: number;
    url?: string;

    b64?: string;

    revisedPrompt?: string;
}
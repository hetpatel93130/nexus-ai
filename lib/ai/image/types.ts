export interface GenerateImageOptions {
    prompt: string;

    size?:
    | "1024x1024"
    | "1536x1536"
    | "1024x1536"
    | "1536x1024";

    quality?: "low" | "medium" | "high";

    background?: "transparent" | "opaque";
}

export interface ImageResult {
    url?: string;

    b64?: string;

    revisedPrompt?: string;
}
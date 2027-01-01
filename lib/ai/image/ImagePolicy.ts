import type { GenerateImageOptions } from "./types";

/** Single-image, balanced-quality defaults. Upgrade only when the request calls for it. */
export function resolveImageOptions(options: GenerateImageOptions): GenerateImageOptions {
    const prompt = options.prompt.trim();
    if (!prompt || prompt.length > 6000) throw new Error("Image prompt must contain 1–6000 characters.");
    const text = prompt.toLowerCase();
    const quality = options.quality ??
        (/\b(?:draft|preview|rough sketch|low quality)\b/.test(text) ? "low" :
            /\b(?:high quality|highest quality|ultra detailed|maximum detail|premium quality|hd|2k)\b/.test(text) ? "high" : "medium");
    const size = options.size ??
        (/\b(?:landscape|wide|widescreen|horizontal|banner)\b/.test(text) ? "1536x1024" :
            /\b(?:portrait orientation|vertical|phone wallpaper|poster format)\b/.test(text) ? "1024x1536" : "1024x1024");
    return { ...options, prompt, quality, size, background: options.background ?? "opaque" };
}

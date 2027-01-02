import type { Allowance } from "@/lib/server/usage/EntitlementPolicy";

export function imageActionState(allowance:Allowance|null|undefined) {
    if(!allowance)return {enabled:false,label:"Checking image availability"};
    if(!allowance.imagesEnabled)return {enabled:false,label:"Image generation is not available yet"};
    if(allowance.imagesLeft<=0)return {enabled:false,label:"No image credits remaining"};
    return {enabled:true,label:"Create an image"};
}

/** Prepare an editable prompt only; routing and image admission remain server-side. */
export function imageDraft(value:string) {
    const text=value.trim();
    if(/^(?:create|generate|make|design|draw|render|paint|illustrate)\s+(?:an?\s+)?(?:image|picture|photo|poster|logo|wallpaper|illustration|artwork|portrait)\b/i.test(text))return value;
    if(/^(?:image|picture|photo|portrait)\s+of\b/i.test(text))return value;
    return "Create an image of "+text;
}

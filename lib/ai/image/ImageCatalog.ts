import type { GenerateImageOptions } from "./types";
type Quality=NonNullable<GenerateImageOptions["quality"]>;
type Size=NonNullable<GenerateImageOptions["size"]>;
type UseCase="photorealism"|"typography"|"creative"|"general";
export interface ImageProfile {
    apiModel:string;
    provider:"openai";
    metadataSource:string;
    verifiedAt:string;
    scores:Record<UseCase,number>;
    prices:Partial<Record<`${Size}:${Quality}`,number>>;
}
const sizes=["1024x1024","1024x1536","1536x1024"];
const qualities=["low","medium","high"];
export function parseImageCatalog(raw:string):ImageProfile[] {
    const profiles=JSON.parse(raw);
    if(!Array.isArray(profiles)||!profiles.length||profiles.length>20)throw new Error("Invalid image catalog.");
    const ids=new Set<string>();
    for(const p of profiles) {
        if(!p||p.provider!=="openai"||typeof p.apiModel!=="string"||!/^[\w.-]{1,120}$/.test(p.apiModel)||ids.has(p.apiModel))
            throw new Error("Invalid image model or unsupported adapter.");
        ids.add(p.apiModel);
        if(new URL(p.metadataSource).protocol!=="https:"||!Number.isFinite(Date.parse(p.verifiedAt))||Date.parse(p.verifiedAt)>Date.now()+86400000)
            throw new Error("Image model requires reviewed metadata.");
        if(!p.prices||typeof p.prices!=="object"||!Object.keys(p.prices).length)throw new Error("Image price matrix required.");
        for(const [key,value] of Object.entries(p.prices)) {
            const [size,quality,extra]=key.split(":");
            if(extra||!sizes.includes(size)||!qualities.includes(quality)||typeof value!=="number"||!Number.isFinite(value)||value<0||value>100)
                throw new Error("Invalid image price quote.");
        }
        for(const key of ["photorealism","typography","creative","general"]) {
            if(typeof p.scores?.[key]!=="number"||!Number.isFinite(p.scores[key])||p.scores[key]<0||p.scores[key]>100)
                throw new Error("Invalid image benchmark score.");
        }
    }
    return profiles;
}
export function selectImageProfile(options:GenerateImageOptions,profiles:ImageProfile[],maxCost:number) {
    if(!Number.isFinite(maxCost)||maxCost<0)throw new Error("Image price cap is invalid.");
    const purpose:UseCase=/\b(?:logo|text|typography|poster|lettering)\b/i.test(options.prompt)?"typography":
        /\b(?:photo|photorealistic|realistic|product photography)\b/i.test(options.prompt)?"photorealism":
        /\b(?:illustration|painting|artwork|concept art)\b/i.test(options.prompt)?"creative":"general";
    const key=`${options.size??"1024x1024"}:${options.quality??"medium"}` as const;
    const ranked=profiles.flatMap(profile=>{
        const price=profile.prices[key];
        if(price===undefined||price>maxCost)return [];
        const value=profile.scores[purpose]*0.85+(1-price/Math.max(maxCost,0.000001))*15;
        return [{profile,price,value}];
    }).sort((a,b)=>b.value-a.value||a.price-b.price||a.profile.apiModel.localeCompare(b.profile.apiModel));
    if(!ranked.length)throw new Error("No reviewed image model fits the requested quality, size and budget.");
    return ranked[0];
}

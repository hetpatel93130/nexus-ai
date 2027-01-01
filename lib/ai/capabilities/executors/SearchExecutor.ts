import { SearchService } from "../../../search/SearchService";
import { TavilyProvider } from "../../../search/providers/TavilyProvider";

import type { AIResponse } from "../../types";

export class SearchExecutor {
    private readonly service = new SearchService(
        new TavilyProvider()
    );

    async execute(query: string, signal?: AbortSignal): Promise<AIResponse> {

        const result = await this.service.search(query, signal);

        const safeSources=result.results.filter(source=>{
            try{return ["http:","https:"].includes(new URL(source.url).protocol);}catch{return false;}
        }).slice(0,8);
        const text =
            result.answer ??
            safeSources
                .map((r) => r.content)
                .join("\n\n");

        return {
            text,

            metadata: {
                provider: "tavily",
                model: "search",
                apiModel: "tavily-search",

                sources: safeSources.map(source => ({
                    title: source.title,
                    url: source.url,
                    content: source.content,
                    score: source.score,
                })),
            },
        };
    }
}

export const searchExecutor =
    new SearchExecutor();
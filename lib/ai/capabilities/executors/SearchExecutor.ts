import { SearchService } from "../../../search/SearchService";
import { TavilyProvider } from "../../../search/providers/TavilyProvider";

import type { AIResponse } from "../../types";

export class SearchExecutor {
    private readonly service = new SearchService(
        new TavilyProvider()
    );

    async execute(query: string): Promise<AIResponse> {

        const result = await this.service.search(query);

        const text =
            result.answer ??
            result.results
                .map((r) => r.content)
                .join("\n\n");

        return {
            text,

            metadata: {
                provider: "tavily",
                model: "search",
                apiModel: "tavily-search",

                sources: result.results.map(source => ({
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
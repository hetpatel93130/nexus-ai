import { SearchDetector } from "../detector/SearchDetector";
import { SearchService } from "../SearchService";
import { TavilyProvider } from "../providers/TavilyProvider";
import type { SearchResponse } from "../types/SearchResult";

export class SearchCapability {
    private readonly search = new SearchService(
        new TavilyProvider()
    );

    async execute(
        prompt: string
    ): Promise<SearchResponse | null> {
        if (!SearchDetector.shouldSearch(prompt)) {
            return null;
        }

        return this.search.search(prompt);
    }
}
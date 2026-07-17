import type { SearchProvider } from "./types/SearchProvider";
import type { SearchResponse } from "./types/SearchResult";

export class SearchService {
    constructor(
        private readonly provider: SearchProvider
    ) { }

    async search(query: string): Promise<SearchResponse> {
        return this.provider.search(query);
    }
}
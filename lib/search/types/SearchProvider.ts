import type { SearchResponse } from "./SearchResult";

export interface SearchProvider {
    search(query: string): Promise<SearchResponse>;
}
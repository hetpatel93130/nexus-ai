import type { SearchResponse } from "./SearchResult";

export interface SearchProvider {
    search(query: string, signal?: AbortSignal): Promise<SearchResponse>;
}
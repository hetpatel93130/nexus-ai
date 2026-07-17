export interface SearchResult {
    title: string;
    url: string;
    content: string;
    score: number;
}

export interface SearchResponse {
    query: string;
    answer?: string;
    results: SearchResult[];
}
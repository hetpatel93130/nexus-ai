import type { SearchProvider } from "../types/SearchProvider";
import type {
    SearchResponse,
    SearchResult,
} from "../types/SearchResult";

interface TavilyResult {
    title: string;
    url: string;
    content: string;
    score: number;
}

interface TavilyApiResponse {
    answer?: string;
    results: TavilyResult[];
}

export class TavilyProvider implements SearchProvider {
    private readonly apiKey =
        process.env.TAVILY_API_KEY!;

    async search(
        query: string, signal?: AbortSignal
    ): Promise<SearchResponse> {
        if (!this.apiKey) throw new Error("Search is not configured.");
        const response = await fetch(
            "https://api.tavily.com/search",
            {
                method: "POST",
                signal,
                headers: {
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify({
                    api_key: this.apiKey,
                    query,
                    search_depth: "advanced",
                    include_answer: true,
                    include_raw_content: false,
                    max_results: 5,
                }),
            }
        );

        if (!response.ok) {
            throw new Error(
                `Tavily search failed (${response.status})`
            );
        }

        const data: TavilyApiResponse =
            await response.json();
       

        const results: SearchResult[] =
            data.results.map((r) => ({
                title: r.title,
                url: r.url,
                content: r.content,
                score: r.score,
            }));

        return {
            query,
            answer: data.answer,
            results,
        };
    }
}
export interface ChatMessage {
    role: "system" | "user" | "assistant";
    content: string;
}

export interface GenerateOptions {
    /**
     * Exact provider model name.
     * Filled automatically by the AIOrchestrator.
     * Example:
     * gemini-2.5-flash
     * llama-3.3-70b-versatile
     */
    model?: string;

    messages: ChatMessage[];

    temperature?: number;

    maxTokens?: number;
}

export interface AIResponse {
    text: string;

    metadata?: {
        provider: string;

        model: string;

        apiModel: string;

        score?: number;

        latency?: number;

        fallback?: boolean;

        routing?: {
            capability?: number;

            quality?: number;

            health?: number;

            latency?: number;

            cost?: number;

            preference?: number;

            total?: number;

            reason?: string;
        };
    };
}

export interface AIProvider {
    readonly name: string;

    generate(
        options: GenerateOptions
    ): Promise<AIResponse>;

    generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string>;
}
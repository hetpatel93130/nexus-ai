export interface ChatMessage {
    role: "system" | "user" | "assistant";
    content: string;
}

export interface ImageAttachment {
    id: string;

    mimeType: string;

    data: string;

    name?: string;

    size?: number;

    width?: number;

    height?: number;
}

export interface GenerateOptions {
    /**
     * Exact provider model name.
     * Filled automatically by the AIOrchestrator.
     */
    model?: string;

    messages: ChatMessage[];

    /**
     * Optional image attachments.
     * Providers that support vision will consume these.
     * Text-only providers simply ignore them.
     */
    images?: ImageAttachment[];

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
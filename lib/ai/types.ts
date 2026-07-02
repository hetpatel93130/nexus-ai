export interface ChatMessage {
    role: "system" | "user" | "assistant";
    content: string;
}

export interface GenerateOptions {
    messages: ChatMessage[];
    temperature?: number;
    maxTokens?: number;
}

export interface AIResponse {
    text: string;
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
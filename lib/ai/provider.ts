import type {
    AIProvider,
    AIResponse,
    GenerateOptions,
} from "./types";

export abstract class BaseAIProvider
    implements AIProvider {
    abstract readonly name: string;

    abstract generate(
        options: GenerateOptions
    ): Promise<AIResponse>;

    abstract generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string>;
}
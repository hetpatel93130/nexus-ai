import { MEMORY_EXTRACTION_PROMPT } from "./prompts/MemoryExtractionPrompt";
import type { MemoryDecision } from "./types";
import type { AIProvider } from "../types";

export class MemoryLLMExtractor {

    constructor(
        private readonly provider: AIProvider
    ) { }

    async extract(
        message: string
    ): Promise<MemoryDecision> {

        throw new Error(
            "Not implemented."
        );

    }

}

export function createMemoryLLMExtractor(
    provider: AIProvider
) {
    return new MemoryLLMExtractor(provider);
}
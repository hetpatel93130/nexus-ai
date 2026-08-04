import { memoryRetriever } from "./MemoryRetriever";

export class ContextBuilder {

    async build(
        userId: string,
        userMessage: string
    ): Promise<string> {

        const memories =
            await memoryRetriever.retrieve(
                userId,
                userMessage
            );

        if (memories.length === 0) {
            return "";
        }

        const lines = memories.map(memory =>
            `- ${memory.key}: ${memory.value}`
        );

        return [
            "## Long-Term Memory",
            "",
            ...lines,
            "",
        ].join("\n");
    }
}

export const contextBuilder =
    new ContextBuilder();
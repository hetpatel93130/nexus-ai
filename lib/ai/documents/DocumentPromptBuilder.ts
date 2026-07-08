import { ChunkEngine } from "./chunking/ChunkEngine";

import type { Document } from "./types/Document";

export interface PromptBuildOptions {
    maxCharacters?: number;

    maxChunks?: number;
}

const DEFAULT_OPTIONS: Required<PromptBuildOptions> = {
    maxCharacters: 12000,
    maxChunks: 8,
};

export class DocumentPromptBuilder {
    constructor(
        private readonly chunkEngine =
            new ChunkEngine()
    ) { }

    build(
        documents: Document[],
        options: PromptBuildOptions = {}
    ): string {

        const config = {
            ...DEFAULT_OPTIONS,
            ...options,
        };

        if (documents.length === 0) {
            return "";
        }

        const sections: string[] = [];

        let usedCharacters = 0;

        for (const document of documents) {

            const chunks =
                this.chunkEngine.chunk(document);

            const selected =
                chunks.slice(
                    0,
                    config.maxChunks
                );

            const chunkText =
                selected
                    .map(
                        (chunk) =>
                            chunk.text
                    )
                    .join("\n\n");

            if (
                usedCharacters +
                chunkText.length >
                config.maxCharacters
            ) {
                break;
            }

            usedCharacters +=
                chunkText.length;

            sections.push(
                [
                    `Document: ${document.name}`,
                    `Type: ${document.type}`,
                    "",
                    chunkText,
                ].join("\n")
            );
        }

        return [
            "The user uploaded the following documents.",
            "Use them as the primary source of truth when answering.",
            "",
            sections.join("\n\n------------------------\n\n"),
        ].join("\n");
    }
}

export const documentPromptBuilder =
    new DocumentPromptBuilder();
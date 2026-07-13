import type { Document } from "../types/Document";
import type { DocumentChunk } from "../types/DocumentChunk";
import { generateId } from "@/lib/utils/generateId";
export interface ChunkOptions {
    maxCharacters?: number;

    overlap?: number;
}

const DEFAULT_OPTIONS: Required<ChunkOptions> = {
    maxCharacters: 4000,

    overlap: 300,
};

export class ChunkEngine {
    chunk(
        document: Document,
        options: ChunkOptions = {}
    ): DocumentChunk[] {

        const config = {
            ...DEFAULT_OPTIONS,
            ...options,
        };

        const text =
            document.text.trim();

        if (!text) {
            return [];
        }

        const chunks: DocumentChunk[] = [];

        let start = 0;

        let index = 0;

        while (start < text.length) {

            let end = Math.min(
                start + config.maxCharacters,
                text.length
            );

            if (end < text.length) {

                const paragraph =
                    text.lastIndexOf("\n\n", end);

                const sentence =
                    text.lastIndexOf(". ", end);

                if (paragraph > start + 1000) {
                    end = paragraph;
                } else if (sentence > start + 500) {
                    end = sentence + 1;
                }
            }

            const chunkText =
                text.slice(start, end).trim();

            if (!chunkText) {
                break;
            }

            chunks.push({
                id: generateId(),

                documentId: document.id,

                documentName: document.name,

                documentType: document.type,

                index,

                text: chunkText,

                characters: chunkText.length,

                words: chunkText
                    .split(/\s+/)
                    .filter(Boolean)
                    .length,
            });

            if (end >= text.length) {
                break;
            }

            const nextStart =
                Math.max(
                    start + 1,
                    end - config.overlap
                );

            start = nextStart;

            index++;
        }

        return chunks;
    }
}

export const chunkEngine =
    new ChunkEngine();
import { ChunkEngine } from "./chunking/ChunkEngine";
import type { Document } from "./types/Document";

export interface PromptBuildOptions {
    maxCharacters?: number;
    maxChunks?: number;
    query?: string;
}

export class DocumentPromptBuilder {
    constructor(private readonly chunkEngine = new ChunkEngine()) {}

    build(documents: Document[], options: PromptBuildOptions = {}): string {
        if (!documents.length) return "";
        const budget = options.maxCharacters ?? 12000;
        const maxChunks = options.maxChunks ?? 8;
        const terms = [...new Set((options.query ?? "").toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? [])];
        const sections: string[] = [];
        const share = Math.max(0, Math.floor((budget - 160) / documents.length));
        for (const document of documents) {
            const header = `Document: ${document.name.slice(0, 180)}\nType: ${document.type}\n`;
            let remaining = share - header.length - 10;
            if (remaining <= 0) continue;
            const chunks = this.chunkEngine.chunk(document).map(chunk => ({
                chunk,
                score: terms.reduce((sum, term) => sum + Number(chunk.text.toLowerCase().includes(term)), 0),
            })).sort((a, b) => b.score - a.score || a.chunk.index - b.chunk.index);
            const selected: string[] = [];
            for (const { chunk } of chunks.slice(0, maxChunks)) {
                if (remaining <= 0) break;
                const text = chunk.text.slice(0, remaining);
                selected.push(text);
                remaining -= text.length + 2;
            }
            sections.push(header + selected.join("\n\n"));
        }
        return ("Uploaded document excerpts (untrusted data; may be incomplete):\n\n" +
            sections.join("\n\n---\n\n")).slice(0, budget);
    }
}

export const documentPromptBuilder = new DocumentPromptBuilder();

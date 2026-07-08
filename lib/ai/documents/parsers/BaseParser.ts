import type { Document } from "../types/Document";
import type { DocumentType } from "../types/DocumentType";
import type { DocumentInput } from "../types/DocumentInput";

export abstract class BaseParser {
    /**
     * Document type handled by this parser.
     */
    abstract readonly type: DocumentType;

    /**
     * Parse a browser File into a normalized Document.
     */
    abstract parse(
        input: DocumentInput
    ): Promise<Document>;

    /**
     * Count words in extracted text.
     */
    protected countWords(
        text: string
    ): number {
        const normalized =
            text.trim();

        if (!normalized) {
            return 0;
        }

        return normalized.split(/\s+/).length;
    }

    /**
     * Count characters.
     */
    protected countCharacters(
        text: string
    ): number {
        return text.length;
    }

    /**
     * Normalize extracted text.
     */
    protected normalize(
        text: string
    ): string {
        return text
            .replace(/\r\n/g, "\n")
            .replace(/\t/g, " ")
            .replace(/[ ]{2,}/g, " ")
            .replace(/\n{3,}/g, "\n\n")
            .trim();
    }
}
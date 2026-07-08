import { BaseParser } from "./BaseParser";

import { DocumentType } from "../types/DocumentType";

import type { Document } from "../types/Document";
import type { DocumentInput } from "../types/DocumentInput";

export class MarkdownParser extends BaseParser {
    readonly type =
        DocumentType.MARKDOWN;

    async parse(
        input: DocumentInput
    ): Promise<Document> {

        const {
            file,
        } = input;

        const raw =
            await file.text();

        const text =
            this.normalize(raw);

        return {
            id: crypto.randomUUID(),

            name: file.name,

            type: this.type,

            mimeType: file.type,

            size: file.size,

            text,

            metadata: {
                words:
                    this.countWords(text),

                characters:
                    this.countCharacters(text),
            },
        };
    }
}
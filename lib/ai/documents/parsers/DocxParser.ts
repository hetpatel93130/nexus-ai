import mammoth from "mammoth";

import { BaseParser } from "./BaseParser";

import { DocumentType } from "../types/DocumentType";

import type { Document } from "../types/Document";
import type { DocumentInput } from "../types/DocumentInput";

export class DocxParser extends BaseParser {
    readonly type =
        DocumentType.DOCX;

    async parse(
        input: DocumentInput
    ): Promise<Document> {

        const {
            file,
            buffer,
        } = input;

        const result =
            await mammoth.extractRawText({
                buffer,
            });

        const text =
            this.normalize(result.value);

        if (!text.trim()) {
            throw new Error(
                "DOCX contains no readable text."
            );
        }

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
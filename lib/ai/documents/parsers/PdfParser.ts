import {
    extractText,
    getDocumentProxy,
    getMeta,
} from "unpdf";

import { BaseParser } from "./BaseParser";

import { DocumentType } from "../types/DocumentType";

import type { Document } from "../types/Document";
import type { DocumentInput } from "../types/DocumentInput";

export class PdfParser extends BaseParser {
    readonly type =
        DocumentType.PDF;

    async parse(
        input: DocumentInput
    ): Promise<Document> {

        const {
            file,
            buffer,
        } = input;

        const pdf =
            await getDocumentProxy(
                new Uint8Array(buffer)
            );

        if(pdf.numPages>500){await pdf.destroy();throw new Error("PDF exceeds the 500-page parsing limit.");}
        try {
        const {
            totalPages,
            text,
        } = await extractText(pdf, {
            mergePages: true,
        });

        const metadata =
            await getMeta(pdf, {
                parseDates: true,
            });

        const finalText =
            this.normalize(text).slice(0,1_000_000);

        if (!finalText.trim()) {
            throw new Error(
                "PDF contains no readable text."
            );
        }
        return {
            id: crypto.randomUUID(),

            name: file.name,

            type: this.type,

            mimeType: file.type,

            size: file.size,

            text: finalText,

            metadata: {
                pages: totalPages,

                title:
                    typeof metadata.info?.Title ===
                        "string"
                        ? metadata.info.Title
                        : undefined,

                author:
                    typeof metadata.info?.Author ===
                        "string"
                        ? metadata.info.Author
                        : undefined,

                subject:
                    typeof metadata.info?.Subject ===
                        "string"
                        ? metadata.info.Subject
                        : undefined,

                creator:
                    typeof metadata.info?.Creator ===
                        "string"
                        ? metadata.info.Creator
                        : undefined,

                producer:
                    typeof metadata.info?.Producer ===
                        "string"
                        ? metadata.info.Producer
                        : undefined,

                words:
                    this.countWords(
                        finalText
                    ),

                characters:
                    this.countCharacters(
                        finalText
                    ),
            },
        };
        } finally {await pdf.destroy();}
    }
}
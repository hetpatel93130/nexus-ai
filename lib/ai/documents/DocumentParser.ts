

import { PdfParser } from "./parsers/PdfParser";
import { DocxParser } from "./parsers/DocxParser";
import { TextParser } from "./parsers/TextParser";
import { MarkdownParser } from "./parsers/MarkdownParser";
import { CsvParser } from "./parsers/CsvParser";
import { XlsxParser } from "./parsers/XlsxParser";

import type { Document } from "./types/Document";
import { BaseParser } from "./parsers/BaseParser";
import {
    DocumentType,
    getDocumentType,
} from "./types/DocumentType";

export class DocumentParser {
    private readonly parsers =
        new Map<DocumentType, BaseParser>();

    constructor() {
        const all: BaseParser[] = [
            new PdfParser(),
            new DocxParser(),
            new TextParser(),
            new MarkdownParser(),
            new CsvParser(),
            new XlsxParser(),
        ];

        for (const parser of all) {
            this.parsers.set(
                parser.type,
                parser
            );
        }
    }

    async parse(
        file: File
    ): Promise<Document> {

        const type =
            getDocumentType(
                file.type,
                file.name
            );

        const parser =
            this.parsers.get(type);

        if (!parser) {
            throw new Error(
                `Unsupported document type: ${file.type}`
            );
        }

        const buffer =
            Buffer.from(
                await file.arrayBuffer()
            );

        return parser.parse({
            file,
            buffer,
        });
    }
}

export const documentParser =
    new DocumentParser();
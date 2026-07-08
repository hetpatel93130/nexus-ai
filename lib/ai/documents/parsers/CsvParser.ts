import * as Papa from "papaparse";

import { BaseParser } from "./BaseParser";

import { DocumentType } from "../types/DocumentType";

import type { Document } from "../types/Document";
import type { DocumentInput } from "../types/DocumentInput";

export class CsvParser extends BaseParser {
    readonly type =
        DocumentType.CSV;

    async parse(
        input: DocumentInput
    ): Promise<Document> {

        const {
            file,
        } = input;

        const raw =
            await file.text();

        const parsed =
            Papa.parse<string[]>(raw);

        const rows =
            parsed.data
                .map((row) => row.join(" | "))
                .join("\n");

        const text =
            this.normalize(rows);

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
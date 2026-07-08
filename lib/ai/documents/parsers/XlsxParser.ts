import * as XLSX from "xlsx";

import { BaseParser } from "./BaseParser";

import { DocumentType } from "../types/DocumentType";

import type { Document } from "../types/Document";
import type { DocumentInput } from "../types/DocumentInput";

export class XlsxParser extends BaseParser {
    readonly type =
        DocumentType.XLSX;

    async parse(
        input: DocumentInput
    ): Promise<Document> {

        const {
            file,
            buffer,
        } = input;

        const workbook =
            XLSX.read(buffer, {
                type: "buffer",
            });

        const sheets: string[] = [];

        for (const name of workbook.SheetNames) {

            const worksheet =
                workbook.Sheets[name];

            const csv =
                XLSX.utils.sheet_to_csv(
                    worksheet
                );

            sheets.push(
                `# ${name}\n${csv}`
            );
        }

        const text =
            this.normalize(
                sheets.join("\n\n")
            );

        if (!text.trim()) {
            throw new Error(
                "Spreadsheet contains no readable text."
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
                sheets:
                    workbook.SheetNames.length,

                words:
                    this.countWords(text),

                characters:
                    this.countCharacters(text),
            },
        };
    }
}
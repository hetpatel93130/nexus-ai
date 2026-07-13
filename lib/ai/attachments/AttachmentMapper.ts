import { documentParser } from "../documents/DocumentParser";

import type { ImageAttachment } from "../types";
import type { Document } from "../documents/types/Document";
import { generateId } from "@/lib/utils/generateId";
export interface AttachmentResult {
    images: ImageAttachment[];

    documents: Document[];
}

export class AttachmentMapper {
    static async fromFiles(
        files: File[]
    ): Promise<AttachmentResult> {

        const images: ImageAttachment[] = [];

        const documents: Document[] = [];

        for (const file of files) {

            if (file.size === 0) {
                continue;
            }

            if (file.type.startsWith("image/")) {

                const buffer =
                    await file.arrayBuffer();

                if (buffer.byteLength === 0) {
                    continue;
                }

                images.push({
                    id: generateId(),

                    mimeType: file.type,

                    data: Buffer.from(buffer).toString(
                        "base64"
                    ),

                    name: file.name,

                    size: file.size,
                });

                continue;
            }

            try {

                const document =
                    await documentParser.parse(file);

                documents.push(document);

            } catch (error) {
                console.error("=================================");
                console.error("DOCUMENT PARSE FAILED");
                console.error("File:", file.name);
                console.error("Type:", file.type);
                console.error(error);
                console.error("=================================");

                throw error;
            }
        }

        return {
            images,
            documents,
        };
    }
}
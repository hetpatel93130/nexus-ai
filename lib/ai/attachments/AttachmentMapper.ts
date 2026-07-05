import type { ImageAttachment } from "../types";

export class AttachmentMapper {
    static async fromFiles(
        files: File[]
    ): Promise<ImageAttachment[]> {
        const images: ImageAttachment[] = [];

        for (const file of files) {
            if (!file.type.startsWith("image/")) {
                continue;
            }

            const buffer = await file.arrayBuffer();

            const base64 = Buffer.from(buffer).toString(
                "base64"
            );

            images.push({
                id: crypto.randomUUID(),
                mimeType: file.type,
                data: base64,
                name: file.name,
                size: file.size,
            });
        }

        return images;
    }
}
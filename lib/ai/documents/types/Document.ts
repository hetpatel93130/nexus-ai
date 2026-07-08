import { DocumentType } from "./DocumentType";

export interface Document {
    id: string;

    name: string;

    type: DocumentType;

    mimeType: string;

    size: number;

    text: string;

    metadata: DocumentMetadata;
}

export interface DocumentMetadata {
    pages?: number;

    sheets?: number;

    words: number;

    characters: number;

    author?: string;

    title?: string;

    subject?: string;

    creator?: string;

    producer?: string;

    createdAt?: Date;

    modifiedAt?: Date;

    language?: string;
}
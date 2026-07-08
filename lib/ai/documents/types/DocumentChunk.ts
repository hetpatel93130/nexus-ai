import type { DocumentType } from "./DocumentType";

export interface DocumentChunk {
    id: string;

    documentId: string;

    documentName: string;

    documentType: DocumentType;

    index: number;

    text: string;

    characters: number;

    words: number;

    metadata?: ChunkMetadata;
}

export interface ChunkMetadata {
    pageStart?: number;

    pageEnd?: number;

    rowStart?: number;

    rowEnd?: number;

    heading?: string;
}
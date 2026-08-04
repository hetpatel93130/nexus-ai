export enum MemoryType {
    SEMANTIC = "semantic",
    EPISODIC = "episodic",
    KNOWLEDGE = "knowledge",
}

export enum MemoryOperation {
    CREATE = "create",
    UPDATE = "update",
    DELETE = "delete",
    IGNORE = "ignore",
}

export interface MemoryRecord {
    id: string;

    userId: string;

    type: MemoryType;

    key: string;

    value: string;

    confidence: number;

    importance: number;

    createdAt: Date;

    updatedAt: Date;
}

export interface Episode {
    id: string;

    userId: string;

    summary: string;

    embedding?: number[];

    createdAt: Date;
}

export interface MemoryDecision {

    operation: MemoryOperation;

    memory?: Partial<MemoryRecord>;

    reason: string;
}

export interface RetrievedMemory {

    memory: MemoryRecord;

    score: number;
}
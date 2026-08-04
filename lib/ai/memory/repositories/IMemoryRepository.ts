import { MemoryRecord } from "../types";

export interface IMemoryRepository {
    create(
        memory: Omit<
            MemoryRecord,
            "id" | "createdAt" | "updatedAt"
        >
    ): Promise<void>;

    update(
        memory: Partial<MemoryRecord>
    ): Promise<void>;

    delete(
        key: string,
        userId: string
    ): Promise<void>;

    findByKey(
        key: string,
        userId: string
    ): Promise<MemoryRecord | null>;

    getRelevant(
        userId: string,
        limit?: number
    ): Promise<MemoryRecord[]>;
}
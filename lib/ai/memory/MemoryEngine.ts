import { memoryExtractor } from "./MemoryExtractor";
import {
    MemoryDecision,
    MemoryOperation,
    MemoryRecord,
} from "./types";

export interface MemoryRepository {
    create(memory: Omit<MemoryRecord, "id" | "createdAt" | "updatedAt">): Promise<void>;
    update(memory: Partial<MemoryRecord>): Promise<void>;
    delete(key: string, userId: string): Promise<void>;
}

export class MemoryEngine {

    constructor(
        private readonly repository: MemoryRepository
    ) { }

    async process(
        userId: string,
        message: string
    ): Promise<MemoryDecision> {

        const decision =
            memoryExtractor.extract(message);

        switch (decision.operation) {

            case MemoryOperation.CREATE:

                if (decision.memory) {

                    await this.repository.create({
                        userId,
                        type: decision.memory.type!,
                        key: decision.memory.key!,
                        value: decision.memory.value!,
                        confidence:
                            decision.memory.confidence ?? 1,
                        importance:
                            decision.memory.importance ?? 5,
                    });
                }

                break;

            case MemoryOperation.UPDATE:

                if (decision.memory) {

                    await this.repository.update({
                        userId,
                        ...decision.memory,
                    });
                }

                break;

            case MemoryOperation.DELETE:

                if (decision.memory?.key) {

                    await this.repository.delete(
                        decision.memory.key,
                        userId
                    );
                }

                break;

            case MemoryOperation.IGNORE:
            default:
                break;
        }

        return decision;
    }
}
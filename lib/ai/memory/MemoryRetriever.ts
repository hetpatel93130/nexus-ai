import { prismaMemoryRepository } from "./repositories/PrismaMemoryRepository";
import { MemoryRecord } from "./types";

export class MemoryRetriever {

    async retrieve(
        userId: string,
        query: string,
        limit = 10
    ): Promise<MemoryRecord[]> {

        const memories =
            await prismaMemoryRepository.getRelevant(
                userId,
                limit
            );

        if (memories.length === 0) {
            return [];
        }

        const words = query
            .toLowerCase()
            .split(/\s+/);

        return memories
            .map(memory => {

                let score = memory.importance;

                const text =
                    `${memory.key} ${memory.value}`.toLowerCase();

                for (const word of words) {

                    if (text.includes(word)) {
                        score += 5;
                    }
                }

                return {
                    score,
                    memory,
                };

            })
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(item => item.memory);

    }
}

export const memoryRetriever =
    new MemoryRetriever();
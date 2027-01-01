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
                Math.min(100,Math.max(limit,40))
            );

        if (memories.length === 0) {
            return [];
        }

        const words = query
            .toLowerCase()
            .match(/[\p{L}\p{N}]{3,}/gu)??[];

        return memories
            .map(memory => {

                let score = 0;

                const text =
                    `${memory.key} ${memory.value}`.toLowerCase();

                for (const word of words) {

                    if (text.includes(word)) {
                        score += 5;
                    }
                }

                return {
                    score:score>0?score+memory.importance:0,
                    memory,
                };

            })
            .filter(item=>item.score>0)
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(item => item.memory);

    }
}

export const memoryRetriever =
    new MemoryRetriever();
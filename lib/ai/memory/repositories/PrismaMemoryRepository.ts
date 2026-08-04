import { prisma } from "@/lib/prisma";

import { MemoryRecord } from "../types";
import { MemoryType as PrismaMemoryType } from "@prisma/client";

import { IMemoryRepository } from "./IMemoryRepository";

export class PrismaMemoryRepository
    implements IMemoryRepository {

    async create(
        memory: Omit<
            MemoryRecord,
            "id" | "createdAt" | "updatedAt"
        >
    ): Promise<void> {

        await prisma.memory.upsert({

            where: {
                userId_key: {
                    userId: memory.userId,
                    key: memory.key,
                },
            },

            create: {
                userId: memory.userId,
                type: memory.type as unknown as PrismaMemoryType,
                key: memory.key,
                value: memory.value,
                confidence: memory.confidence,
                importance: memory.importance,
            },

            update: {
                value: memory.value,
                confidence: memory.confidence,
                importance: memory.importance,
                archived: false,
            },
        });
    }

    async update(
        memory: Partial<MemoryRecord>
    ): Promise<void> {

        if (!memory.userId || !memory.key) {
            return;
        }

        await prisma.memory.update({

            where: {
                userId_key: {
                    userId: memory.userId,
                    key: memory.key,
                },
            },

            data: {
                value: memory.value,
                confidence: memory.confidence,
                importance: memory.importance,
            },
        });
    }

    async delete(
        key: string,
        userId: string
    ): Promise<void> {

        await prisma.memory.update({

            where: {
                userId_key: {
                    userId,
                    key,
                },
            },

            data: {
                archived: true,
            },
        });
    }

    async findByKey(
        key: string,
        userId: string
    ): Promise<MemoryRecord | null> {

        return prisma.memory.findUnique({

            where: {
                userId_key: {
                    userId,
                    key,
                },
            },

        }) as Promise<MemoryRecord | null>;
    }

    async getRelevant(
        userId: string,
        limit = 20
    ): Promise<MemoryRecord[]> {

        const memories = await prisma.memory.findMany({
            where: {
                userId,
                archived: false,
            },
            orderBy: [
                {
                    importance: "desc",
                },
                {
                    updatedAt: "desc",
                },
            ],
            take: limit,
        });

        return memories.map((memory) => ({
            id: memory.id,
            userId: memory.userId,
            type: memory.type as any,
            key: memory.key,
            value: memory.value,
            confidence: memory.confidence,
            importance: memory.importance,
            createdAt: memory.createdAt,
            updatedAt: memory.updatedAt,
        }));
    }
}

export const prismaMemoryRepository =
    new PrismaMemoryRepository();
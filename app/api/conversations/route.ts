import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth/options";

export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json([], {
                status: 401,
            });
        }

        const user = await prisma.user.findUnique({
            where: {
                email: session.user.email,
            },
            include: {
                conversations: {
                    orderBy: {
                        updatedAt: "desc",
                    },
                    select: {
                        id: true,
                        title: true,
                        messages: true,
                        createdAt: true,
                        updatedAt: true,
                    },
                },
            },
        });

        return NextResponse.json(
            user?.conversations ?? []
        );
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                error: "Failed to load conversations",
            },
            {
                status: 500,
            }
        );
    }
}

export async function POST(
    request: NextRequest
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json(
                {
                    error: "Unauthorized",
                },
                {
                    status: 401,
                }
            );
        }


        const { conversation } =
            await request.json();
        if (!conversation?.id) {
            return NextResponse.json(
                { error: "Invalid conversation." },
                { status: 400 }
            );
        }

        let user =
            await prisma.user.findUnique({
                where: {
                    email:
                        session.user.email,
                },
            });

        if (!user) {
            user =
                await prisma.user.create({
                    data: {
                        email:
                            session.user.email,
                        name:
                            session.user.name,
                        image:
                            session.user.image,
                    },
                });
        }

        const existing = await prisma.conversation.findUnique({
            where: { id: conversation.id },
            select: { userId: true }
        });

        if (existing && existing.userId !== user.id) {
            return NextResponse.json(
                { error: "Forbidden" },
                { status: 403 }
            );
        }

        const saved =
            await prisma.conversation.upsert({
                where: {
                    id: conversation.id,
                },
                update: {
                    title:
                        conversation.title,
                    messages:
                        conversation.messages,
                },
                create: {
                    id:
                        conversation.id,
                    title:
                        conversation.title,
                    messages:
                        conversation.messages,
                    userId: user.id,
                },
            });

        return NextResponse.json(saved);
    } catch (error) {
        console.error("================================");
        console.error(error);

        if (error instanceof Error) {
            console.error(error.message);
            console.error(error.stack);
        }

        console.error("================================");

        return NextResponse.json(
            {
                error: error instanceof Error
                    ? error.message
                    : "Unknown error",
            },
            {
                status: 500,
            }
        );
    }
}
export async function DELETE(
    request: NextRequest
) {
    try {
        const session = await getServerSession(
            authOptions
        );

        if (!session?.user?.email) {
            return NextResponse.json(
                {
                    error: "Unauthorized",
                },
                {
                    status: 401,
                }
            );
        }

        const { searchParams } = new URL(
            request.url
        );

        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json(
                {
                    error: "Conversation ID is required.",
                },
                {
                    status: 400,
                }
            );
        }

        const existing = await prisma.conversation.findUnique({
            where: { id },
            select: { userId: true, user: { select: { email: true } } },
        });

        if (existing && existing.user.email !== session.user.email) {
            return NextResponse.json(
                { error: "Forbidden" },
                { status: 403 }
            );
        }

        if (!existing) {
            return NextResponse.json(
                { error: "Not Found" },
                { status: 404 }
            );
        }

        await prisma.conversation.delete({
            where: {
                id,
            },
        });

        return NextResponse.json({
            success: true,
        });
    } catch (error) {
        console.error("================================");
        console.error(error);

        if (error instanceof Error) {
            console.error(error.message);
            console.error(error.stack);
        }

        console.error("================================");

        return NextResponse.json(
            {
                error: error instanceof Error
                    ? error.message
                    : "Unknown error",
            },
            {
                status: 500,
            }
        );
    }
}
export async function PATCH(
    request: NextRequest
) {
    try {
        const session = await getServerSession(
            authOptions
        );

        if (!session?.user?.email) {
            return NextResponse.json(
                {
                    error: "Unauthorized",
                },
                {
                    status: 401,
                }
            );
        }

        const { conversation } =
            await request.json();
        if (!conversation?.id) {
            return NextResponse.json(
                { error: "Invalid conversation." },
                { status: 400 }
            );
        }

        const existing = await prisma.conversation.findUnique({
            where: { id: conversation.id },
            select: { userId: true, user: { select: { email: true } } },
        });

        if (existing && existing.user.email !== session.user.email) {
            return NextResponse.json(
                { error: "Forbidden" },
                { status: 403 }
            );
        }

        if (!existing) {
            return NextResponse.json(
                { error: "Not Found" },
                { status: 404 }
            );
        }

        const updated =
            await prisma.conversation.update({
                where: {
                    id: conversation.id,
                },
                data: {
                    title: conversation.title,
                    messages:
                        conversation.messages,
                },
            });

        return NextResponse.json(updated);
    } catch (error) {
        console.error("================================");
        console.error(error);

        if (error instanceof Error) {
            console.error(error.message);
            console.error(error.stack);
        }

        console.error("================================");

        return NextResponse.json(
            {
                error: error instanceof Error
                    ? error.message
                    : "Unknown error",
            },
            {
                status: 500,
            }
        );
    }
}
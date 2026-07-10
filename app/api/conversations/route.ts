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
        console.error(error);

        return NextResponse.json(
            {
                error:
                    "Failed to save conversation",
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

        await prisma.conversation.deleteMany({
            where: {
                id,
                user: {
                    email: session.user.email,
                },
            },
        });

        return NextResponse.json({
            success: true,
        });
    } catch (error) {
        console.error(
            "DELETE conversation:",
            error
        );

        return NextResponse.json(
            {
                error:
                    "Failed to delete conversation.",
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

        const updated =
            await prisma.conversation.updateMany({
                where: {
                    id: conversation.id,
                    user: {
                        email: session.user.email,
                    },
                },
                data: {
                    title: conversation.title,
                    messages:
                        conversation.messages,
                },
            });

        return NextResponse.json(updated);
    } catch (error) {
        console.error(
            "PATCH conversation:",
            error
        );

        return NextResponse.json(
            {
                error:
                    "Failed to update conversation.",
            },
            {
                status: 500,
            }
        );
    }
}
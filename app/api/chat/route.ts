import { NextResponse } from "next/server";

import { chatService } from "@/lib/chat/service";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const message =
            typeof body.message === "string"
                ? body.message.trim()
                : "";

        if (!message) {
            return NextResponse.json(
                {
                    message: "Message is required.",
                },
                {
                    status: 400,
                }
            );
        }

        const response =
            await chatService.sendMessage(message);

        return NextResponse.json({
            message: response.text,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                message:
                    "Something went wrong while contacting Nexus AI.",
            },
            {
                status: 500,
            }
        );
    }
}
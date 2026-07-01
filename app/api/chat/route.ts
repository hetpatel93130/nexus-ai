import { NextResponse } from "next/server";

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

        // Temporary AI response.
        // Gemini/OpenAI provider will be connected later.
        return NextResponse.json({
            message: `You said: ${message}`,
        });
    } catch {
        return NextResponse.json(
            {
                message: "Invalid request.",
            },
            {
                status: 500,
            }
        );
    }
}
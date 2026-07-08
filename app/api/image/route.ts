import { NextRequest, NextResponse } from "next/server";

import { imageManager } from "@/lib/ai/image/ImageManager";

export async function POST(
    request: NextRequest
) {
    try {
        const body = await request.json();

        const result = await imageManager.generate({
            prompt: body.prompt,
            size: body.size,
            quality: body.quality,
            background: body.background,
        });

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            {
                error:
                    error instanceof Error
                        ? error.message
                        : "Image generation failed.",
            },
            {
                status: 500,
            }
        );
    }
}
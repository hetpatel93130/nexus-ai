import { NextResponse } from "next/server";

export async function POST() {
    return NextResponse.json({
        message:
            `Nexus Alpha 2.0 focuses on intelligent understanding rather than content generation.

I can analyze images, documents, PDFs, screenshots, diagrams, and other uploaded content, answer questions about them, extract information, summarize, compare, and help you work with them.

Image, video, and document generation will be available in Nexus Vision Alpha 3.0.`,
    });
}
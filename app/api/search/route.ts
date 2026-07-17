import { NextResponse } from "next/server";
import { TavilyProvider } from "@/lib/search";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const query =
        searchParams.get("q") ?? "latest AI news";

    try {
        const provider = new TavilyProvider();

        const result = await provider.search(query);

        return NextResponse.json(result);
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                error:
                    error instanceof Error
                        ? error.message
                        : "Unknown error",
            },
            {
                status: 500,
            }
        );
    }
}
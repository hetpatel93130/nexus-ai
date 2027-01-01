import { NextResponse } from "next/server";
// A developer test endpoint must not expose a paid Places API to anonymous callers.
export async function GET() {
    return NextResponse.json({available:Boolean(process.env.GOOGLE_MAPS_API_KEY)},{
        headers:{"Cache-Control":"no-store"},
    });
}

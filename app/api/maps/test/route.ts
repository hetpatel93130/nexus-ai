import { NextResponse } from "next/server";
import { PlacesService } from "@/lib/services/PlacesService";

export async function GET() {
    try {
        const placesService = new PlacesService();

        const restaurants = await placesService.searchNearby({
            latitude: 23.0225,
            longitude: 72.5714,
            includedTypes: ["restaurant"],
            radius: 5000,
            maxResultCount: 5,
        });

        return NextResponse.json({
            success: true,
            count: restaurants.length,
            data: restaurants,
        });
    } catch (error) {
        

        return NextResponse.json(
            {
                success: false,
                error:
                    error instanceof Error ? error.message : "Unknown error",
            },
            {
                status: 500,
            }
        );
    }
}
import type { AIResponse } from "../../types";
import { MapQueryParser } from "../maps/MapQueryParser";
import { PlacesService } from "@/lib/services/PlacesService";
import { PlaceTypeResolver } from "../maps/PlaceTypeResolver";
import { searchExecutor } from "./SearchExecutor";
export class MapsExecutor {
    private readonly places = new PlacesService();

    async execute(
        query: string,
        location?: {
            latitude: number;
            longitude: number;
        }
    ): Promise<AIResponse> {

        const request = MapQueryParser.parse(query);

        if (!request) {
            return {
                text: "I couldn't understand the map request. Try asking for a route or nearby place.",
                metadata: {
                    provider: "google",
                    model: "Maps",
                    apiModel: "google-maps",
                },
            };
        }

        // --------------------------
        // Nearby search
        // --------------------------

        // --------------------------
        // Nearby search
        // --------------------------

        if (request.type === "nearby") {

            if (!location) {
                return {
                    text: "📍 Please enable location access so I can find nearby places.",
                    metadata: {
                        provider: "google",
                        model: "Maps",
                        apiModel: "google-maps",
                    },
                };
            }

            const resolved = PlaceTypeResolver.resolve(
                request.place ?? ""
            );

            // Unsupported Google Place type → use Search capability
            if (!resolved.supported) {
                return await searchExecutor.execute(
                    `${resolved.original} near me`
                );
            }

            const places = await this.places.searchNearby({
                latitude: location.latitude,
                longitude: location.longitude,
                includedTypes: [resolved.googleType!],
                maxResultCount: 10,
            });

            if (places.length === 0) {
                return {
                    text: `No ${resolved.original} found nearby.`,
                    metadata: {
                        provider: "google",
                        model: "Maps",
                        apiModel: "google-maps",
                    },
                };
            }

            const text = places
                .map(
                    (place, index) =>
                        `${index + 1}. ${place.displayName}
📍 ${place.formattedAddress}
⭐ ${place.rating ?? "N/A"}`
                )
                .join("\n\n");

            return {
                text,
                metadata: {
                    provider: "google",
                    model: "Maps",
                    apiModel: "google-maps",
                },
            };
        }

        // --------------------------
        // Directions
        // --------------------------

        const origin = request.origin!;
        const destination = request.destination!;

        const mapsUrl =
            `https://www.google.com/maps/dir/${encodeURIComponent(origin)}/${encodeURIComponent(destination)}`;

        return {
            text:
                `I've prepared the best Google Maps route for you.\n\nClick the card below to open it in Google Maps.`,
            metadata: {
                provider: "google",
                model: "Maps",
                apiModel: "google-maps",
                maps: {
                    type: "directions",
                    url: mapsUrl,
                    origin,
                    destination,
                },
            },
        };
    }
}

export const mapsExecutor = new MapsExecutor();
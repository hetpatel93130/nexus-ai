import type { AIResponse } from "../../types";
import { MapQueryParser } from "../maps/MapQueryParser";
import { PlacesService } from "@/lib/services/PlacesService";
import { PlaceTypeResolver } from "../maps/PlaceTypeResolver";
export class MapsExecutor {
    private readonly places = new PlacesService();

    async execute(
        query: string,
        location?: {
            latitude: number;
            longitude: number;
        }, signal?: AbortSignal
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
                return {text:"That nearby place type is not supported. Specify a common place type, or provide a city for web research.",
                    metadata:{provider:"nexus",model:"Maps clarification",apiModel:"maps"}};
            }

            const places = await this.places.searchNearby({
                latitude: location.latitude,
                longitude: location.longitude,
                includedTypes: [resolved.googleType!],
                maxResultCount: 10,
            }, signal);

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
                    places:places.map(place=>({
                        name:place.displayName,
                        address:place.formattedAddress,
                        rating:place.rating,
                        url:place.googleMapsUri,
                    })),
                    provider: "google",
                    model: "Maps",
                    apiModel: "google-maps",
                },
            };
        }

        // --------------------------
        // Directions
        // --------------------------

        const origin = request.origin ?? (location ? `${location.latitude},${location.longitude}` : undefined);
        const destination = request.destination;
        if(!origin||!destination)return {text:"What is your starting point and destination?",metadata:{provider:"nexus",model:"Maps clarification",apiModel:"maps"}};

        const mapsUrl =
            `https://www.google.com/maps/dir/${encodeURIComponent(origin)}/${encodeURIComponent(destination)}`;

        return {
            text:
                `Open Google Maps to calculate directions between the specified locations.`,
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
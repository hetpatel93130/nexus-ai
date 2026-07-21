import type { AIResponse } from "../../types";
import {
    MapQueryParser,
} from "../maps/MapQueryParser";

export class MapsExecutor {
    async execute(query: string): Promise<AIResponse> {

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

        if (request.type === "nearby") {
            return {
                text:
                    "📍 Please share your location or enable location access so I can find nearby places.",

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

        const mapsUrl = `https://www.google.com/maps/dir/${encodeURIComponent(origin)}/${encodeURIComponent(destination)}`;

        return {
            text: `I've prepared the best Google Maps route for you.

Click the card below to open it in Google Maps.`,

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
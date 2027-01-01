export interface MapRequest {
    type: "directions" | "nearby";
    origin?: string;
    destination?: string;
    place?: string;
}

export class MapQueryParser {
    static parse(query: string): MapRequest | null {
        const original = query.trim();
        const lower = original.toLowerCase();

        // -----------------------
        // Nearby search
        // -----------------------

        if (
            /\b(near me|nearby|nearest)\b/i.test(lower)
        ) {
            const rawPlace = original
                .replace(/\b(find|show|nearest|nearby|near me)\b/gi, "")
                .trim()
                .toLowerCase();

            const typeMap: Record<string, string> = {
                restaurant: "restaurant",
                restaurants: "restaurant",

                cafe: "cafe",
                cafes: "cafe",
                "coffee shop": "cafe",
                "coffee shops": "cafe",

                hospital: "hospital",
                hospitals: "hospital",

                pharmacy: "pharmacy",
                pharmacies: "pharmacy",

                atm: "atm",
                atms: "atm",

                bank: "bank",
                banks: "bank",

                hotel: "hotel",
                hotels: "hotel",

                mall: "shopping_mall",
                malls: "shopping_mall",

                supermarket: "supermarket",

                gym: "gym",
                gyms: "gym",

                park: "park",
                parks: "park",

                petrol: "gas_station",
                "petrol pump": "gas_station",
                "petrol pumps": "gas_station",
                gas: "gas_station",
                "gas station": "gas_station",
            };

            const place = typeMap[rawPlace] ?? rawPlace;

            return {
                type: "nearby",
                place,
            };
        }

        // -----------------------
        // Directions
        // -----------------------

        const destinationOnly=original.match(/^(?:directions?|route|navigate|drive|travel|go)\s+to\s+(.+?)[?!.]?$/i);
        if(destinationOnly)return {type:"directions",destination:destinationOnly[1].trim()};
        const between=original.match(/^(?:distance between|how far is)\s+(.+?)\s+(?:and|from)\s+(.+?)[?!.]?$/i);
        if(between)return {type:"directions",origin:between[1].trim(),destination:between[2].trim()};
        const toIndex = lower.lastIndexOf(" to ");

        if (toIndex === -1) {
            return null;
        }

        let left = original.substring(0, toIndex).trim();

        const destination =
            original.substring(toIndex + 4).trim().replace(/[?!.]+$/,"");

        left = left

            .replace(/^best\s+/i, "")

            .replace(/^fastest\s+/i, "")

            .replace(/^shortest\s+/i, "")

            .replace(/^quickest\s+/i, "")

            .replace(/^route(?:\s+for)?\s+/i, "")

            .replace(/^route\s+for\s+/i, "")

            .replace(/^directions?\s+/i, "")

            .replace(/^navigate\s+/i, "")

            .replace(/^distance\s+/i, "")

            .replace(/^go\s+/i, "")

            .replace(/^travel\s+/i, "")

            .replace(/^drive\s+/i, "")

            .replace(/^from\s+/i, "")

            .trim();

        if (!left || !destination) {
            return null;
        }

        return {
            type: "directions",
            origin: left,
            destination,
        };
    }
}
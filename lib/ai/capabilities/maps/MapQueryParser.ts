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
            const place = original
                .replace(/\b(find|show|nearest|nearby|near me)\b/gi, "")
                .trim();

            return {
                type: "nearby",
                place,
            };
        }

        // -----------------------
        // Directions
        // -----------------------

        const toIndex = lower.lastIndexOf(" to ");

        if (toIndex === -1) {
            return null;
        }

        let left = original.substring(0, toIndex).trim();

        const destination =
            original.substring(toIndex + 4).trim();

        left = left

            .replace(/^best\s+/i, "")

            .replace(/^fastest\s+/i, "")

            .replace(/^shortest\s+/i, "")

            .replace(/^quickest\s+/i, "")

            .replace(/^route\s+/i, "")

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
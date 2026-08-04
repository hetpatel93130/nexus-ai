export interface PlaceTypeResult {
    supported: boolean;
    googleType?: string;
    original: string;
}

export class PlaceTypeResolver {
    private static readonly GOOGLE_PLACE_TYPES =
        new Map<string, string>([
            // Food
            ["restaurant", "restaurant"],
            ["restaurants", "restaurant"],
            ["cafe", "cafe"],
            ["cafes", "cafe"],
            ["coffee shop", "cafe"],
            ["coffee shops", "cafe"],
            ["bakery", "bakery"],
            ["bakeries", "bakery"],

            // Health
            ["hospital", "hospital"],
            ["hospitals", "hospital"],
            ["pharmacy", "pharmacy"],
            ["pharmacies", "pharmacy"],
            ["doctor", "doctor"],
            ["doctors", "doctor"],
            ["dentist", "dentist"],

            // Finance
            ["atm", "atm"],
            ["atms", "atm"],
            ["bank", "bank"],
            ["banks", "bank"],

            // Fuel
            ["petrol pump", "gas_station"],
            ["petrol pumps", "gas_station"],
            ["gas station", "gas_station"],
            ["gas stations", "gas_station"],
            ["fuel station", "gas_station"],
            ["fuel stations", "gas_station"],

            // Shopping
            ["mall", "shopping_mall"],
            ["malls", "shopping_mall"],
            ["shopping mall", "shopping_mall"],
            ["supermarket", "supermarket"],
            ["grocery store", "supermarket"],

            // Hotels
            ["hotel", "hotel"],
            ["hotels", "hotel"],
            ["lodging", "lodging"],

            // Fitness
            ["gym", "gym"],
            ["gyms", "gym"],

            // Nature
            ["park", "park"],
            ["parks", "park"],

            // Transport
            ["bus station", "bus_station"],
            ["train station", "train_station"],
            ["airport", "airport"],

            // EV
            [
                "ev charging station",
                "electric_vehicle_charging_station",
            ],
            [
                "charging station",
                "electric_vehicle_charging_station",
            ],
            [
                "ev charger",
                "electric_vehicle_charging_station",
            ],

            // Emergency
            ["police", "police"],
            ["police station", "police"],
            ["fire station", "fire_station"],
        ]);

    static resolve(place: string): PlaceTypeResult {
        const normalized = place
            .trim()
            .toLowerCase();

        const googleType =
            this.GOOGLE_PLACE_TYPES.get(normalized);

        if (!googleType) {
            return {
                supported: false,
                original: normalized,
            };
        }

        return {
            supported: true,
            googleType,
            original: normalized,
        };
    }
}
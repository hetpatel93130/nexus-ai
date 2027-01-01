export interface PlaceLocation {
    latitude: number;
    longitude: number;
}

export interface PlacePhoto {
    name: string;
}

export interface PlaceResult {
    id: string;
    displayName: string;
    formattedAddress: string;
    rating?: number;
    userRatingCount?: number;
    businessStatus?: string;
    googleMapsUri?: string;
    websiteUri?: string;
    nationalPhoneNumber?: string;
    priceLevel?: string;
    photos: PlacePhoto[];
    location: PlaceLocation;
}

export interface NearbySearchOptions {
    latitude: number;
    longitude: number;
    radius?: number;
    includedTypes: string[];
    maxResultCount?: number;
}

export class PlacesService {
    private readonly apiKey: string;

    private readonly baseUrl =
        "https://places.googleapis.com/v1";

    constructor() {
        this.apiKey = process.env.GOOGLE_MAPS_API_KEY ?? "";

    }

    async searchNearby(
        options: NearbySearchOptions, signal?: AbortSignal
    ): Promise<PlaceResult[]> {
        if (!this.apiKey) throw new Error("Nearby places are not configured.");
        const response = await fetch(`${this.baseUrl}/places:searchNearby`, {
            method: "POST",
            signal,
            headers: {
                "Content-Type": "application/json",
                "X-Goog-Api-Key": this.apiKey,
                "X-Goog-FieldMask":
                    "places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.businessStatus,places.googleMapsUri,places.websiteUri,places.nationalPhoneNumber,places.priceLevel,places.photos",
            },
            body: JSON.stringify({
                includedTypes: options.includedTypes,
                maxResultCount: options.maxResultCount ?? 10,
                locationRestriction: {
                    circle: {
                        center: {
                            latitude: options.latitude,
                            longitude: options.longitude,
                        },
                        radius: options.radius ?? 5000,
                    },
                },
            }),
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(
                `Google Places API Error (${response.status}): ${error}`
            );
        }

        const data = await response.json();

        return (data.places ?? []).map((place: any) => ({
            id: place.id,
            displayName: place.displayName?.text ?? "",
            formattedAddress: place.formattedAddress ?? "",
            rating: place.rating,
            userRatingCount: place.userRatingCount,
            businessStatus: place.businessStatus,
            googleMapsUri: place.googleMapsUri,
            websiteUri: place.websiteUri,
            nationalPhoneNumber: place.nationalPhoneNumber,
            priceLevel: place.priceLevel,
            photos: place.photos ?? [],
            location: {
                latitude: place.location?.latitude ?? 0,
                longitude: place.location?.longitude ?? 0,
            },
        }));
    }
}
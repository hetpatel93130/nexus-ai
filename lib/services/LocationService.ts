export interface UserLocation {
    latitude: number;
    longitude: number;
}

export class LocationService {

    async getCurrentLocation(): Promise<UserLocation> {

        if (!navigator.geolocation) {
            throw new Error(
                "Geolocation is not supported by this browser."
            );
        }

        return new Promise((resolve, reject) => {

            navigator.geolocation.getCurrentPosition(

                (position) => {

                    resolve({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                    });

                },

                (error) => {

                    switch (error.code) {

                        case error.PERMISSION_DENIED:
                            reject(
                                new Error(
                                    "Location permission was denied."
                                )
                            );
                            break;

                        case error.POSITION_UNAVAILABLE:
                            reject(
                                new Error(
                                    "Location information is unavailable."
                                )
                            );
                            break;

                        case error.TIMEOUT:
                            reject(
                                new Error(
                                    "Location request timed out."
                                )
                            );
                            break;

                        default:
                            reject(
                                new Error(
                                    "Unable to retrieve location."
                                )
                            );
                    }

                },

                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 300000,
                }

            );

        });

    }

}

export const locationService = new LocationService();
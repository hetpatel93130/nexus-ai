import type {
    WeatherProvider,
    WeatherResult,
} from "../types";

interface GeocodingResponse {
    results?: Array<{
        name: string;
        country: string;
        latitude: number;
        longitude: number;
    }>;
}

interface ForecastResponse {
    current: {
        temperature_2m: number;
        apparent_temperature: number;
        relative_humidity_2m: number;
        wind_speed_10m: number;
        weather_code: number;
    };
}

export class OpenMeteoProvider
    implements WeatherProvider {

    async getWeather(
        location: string, signal?: AbortSignal
    ): Promise<WeatherResult> {

        // ---------- Geocoding ----------
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1`, {signal}
        );

        if (!geoResponse.ok) {
            throw new Error("Failed to find location.");
        }

        const geo: GeocodingResponse =
            await geoResponse.json();

        const place = geo.results?.[0];

        if (!place) {
            throw new Error("Location not found.");
        }

        // ---------- Forecast ----------
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code`, {signal}
        );

        if (!weatherResponse.ok) {
            throw new Error("Failed to fetch weather.");
        }

        const forecast: ForecastResponse =
            await weatherResponse.json();

        const current = forecast.current;

        const condition =
            this.getCondition(current.weather_code);
        return {
            text: "",

            weather: {
                location: `${place.name}, ${place.country}`,
                temperature: current.temperature_2m,
                feelsLike: current.apparent_temperature,
                humidity: current.relative_humidity_2m,
                windSpeed: current.wind_speed_10m,
                condition,
                icon: this.getIcon(current.weather_code),
            },
        };
    }

    private getCondition(
        code: number
    ): string {

        if (code === 0) return "Clear";

        if ([1, 2, 3].includes(code))
            return "Partly Cloudy";

        if ([45, 48].includes(code))
            return "Fog";

        if (
            [51, 53, 55, 56, 57].includes(code)
        )
            return "Drizzle";

        if (
            [61, 63, 65, 66, 67].includes(code)
        )
            return "Rain";

        if (
            [71, 73, 75, 77].includes(code)
        )
            return "Snow";

        if (
            [80, 81, 82].includes(code)
        )
            return "Rain Showers";

        if (
            [95, 96, 99].includes(code)
        )
            return "Thunderstorm";

        return "Unknown";
    }

    private getIcon(
        code: number
    ): string {

        if (code === 0) return "☀️";

        if ([1, 2, 3].includes(code))
            return "⛅";

        if ([45, 48].includes(code))
            return "🌫️";

        if (
            [51, 53, 55, 56, 57].includes(code)
        )
            return "🌦️";

        if (
            [61, 63, 65, 66, 67].includes(code)
        )
            return "🌧️";

        if (
            [71, 73, 75, 77].includes(code)
        )
            return "❄️";

        if (
            [80, 81, 82].includes(code)
        )
            return "🌦️";

        if (
            [95, 96, 99].includes(code)
        )
            return "⛈️";

        return "🌍";
    }
}
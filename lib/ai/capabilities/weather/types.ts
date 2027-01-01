export interface WeatherData {
    location: string;

    temperature: number;

    feelsLike: number;

    humidity: number;

    windSpeed: number;

    condition: string;

    icon: string;
}

export interface WeatherResult {
    text: string;

    weather: WeatherData;
}

export interface WeatherProvider {
    getWeather(
        location: string, signal?: AbortSignal
    ): Promise<WeatherResult>;
}
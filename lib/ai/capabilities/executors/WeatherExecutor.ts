import { WeatherService } from "../weather/WeatherService";

import type { AIResponse } from "../../types";
import type { WeatherTaskMetadata } from "../../orchestrator/types/Task";

export class WeatherExecutor {

    private readonly service =
        new WeatherService();

    async execute(
        weather?: WeatherTaskMetadata, signal?: AbortSignal
    ): Promise<AIResponse> {

        const location = weather?.location;

        if (!location) {
            throw new Error("Weather location not found.");
        }

        const result =
            await this.service.getWeather(location, signal);
       

        return {
            text: result.text,

            metadata: {
                provider: "open-meteo",
                model: "weather",
                apiModel: "forecast",
                weather: result.weather,
            },
        };
    }
}

export const weatherExecutor =
    new WeatherExecutor();
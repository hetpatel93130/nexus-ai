import { OpenMeteoProvider } from "./providers/OpenMeteoProvider";

import type {
    WeatherProvider,
    WeatherResult,
} from "./types";

export class WeatherService {

    constructor(
        private readonly provider: WeatherProvider =
            new OpenMeteoProvider()
    ) { }

    async getWeather(
        location: string
    ): Promise<WeatherResult> {

        return this.provider.getWeather(
            location
        );
    }
}
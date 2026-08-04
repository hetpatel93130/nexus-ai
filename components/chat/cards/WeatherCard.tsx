import {
    Cloud,
    Droplets,
    Thermometer,
    Wind,
} from "lucide-react";

interface WeatherCardProps {
    weather: {
        location: string;
        temperature: number;
        feelsLike: number;
        humidity: number;
        windSpeed: number;
        condition: string;
        icon: string;
    };
}

export function WeatherCard({
    weather,
}: WeatherCardProps) {
    return (
        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5 backdrop-blur-xl">

            <div className="flex items-center gap-3">

                <span className="text-4xl">
                    {weather.icon}
                </span>

                <div>
                    <h3 className="text-lg font-semibold">
                        {weather.location}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                        {weather.condition}
                    </p>
                </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">

                <div className="flex items-center gap-2">
                    <Thermometer size={18} />
                    <span>{weather.temperature}°C</span>
                </div>

                <div className="flex items-center gap-2">
                    <Cloud size={18} />
                    <span>Feels {weather.feelsLike}°C</span>
                </div>

                <div className="flex items-center gap-2">
                    <Droplets size={18} />
                    <span>{weather.humidity}%</span>
                </div>

                <div className="flex items-center gap-2">
                    <Wind size={18} />
                    <span>{weather.windSpeed} km/h</span>
                </div>

            </div>
        </div>
    );
}
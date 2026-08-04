import { Capability } from "../types/Capability";
import {
    TaskType,
    type TaskMetadata,
} from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class WeatherDetector extends BaseDetector {

    readonly id = "weather";

    readonly priority = 90;

    private readonly weatherPattern =
        /(weather|forecast|temperature|humidity|rain|rainfall|storm|thunderstorm|wind|aqi|air quality|climate)/i;

    detect(
        context: DetectionContext
    ): IntentCandidate {

        const prompt =
            context.prompt;

        if (!this.weatherPattern.test(prompt)) {
            return {
                detectorId: this.id,
                matched: false,
                confidence: 0,
                priority: this.priority,
                specificity: 1,
                deterministic: true,
                estimatedLatency: 150,
                estimatedCost: 0,
                task: {},
            };
        }

        const location =
            this.extractLocation(prompt);

        const metadata: TaskMetadata | undefined =
            location
                ? {
                    weather: {
                        location,
                    },
                }
                : undefined;

        return {
            detectorId: this.id,
            matched: true,
            confidence: location ? 0.99 : 0.90,
            priority: this.priority,
            specificity: location ? 1 : 0.8,
            deterministic: true,
            estimatedLatency: 150,
            estimatedCost: 0,
            task: {
                type: TaskType.SEARCH,
                capabilities: [
                    Capability.SEARCH,
                    Capability.WEATHER,
                ],
                metadata,
            },
        };

    }

    private extractLocation(
        prompt: string
    ): string | undefined {

        const match =
            prompt.match(
                /\b(?:in|at|for)\s+([A-Za-z\s]+?)(?:\?|$|today|tomorrow|now)/i
            ) ??
            prompt.match(
                /\b(?:weather|forecast|temperature|humidity|rain)\s+([A-Za-z\s]+?)(?:\?|$|today|tomorrow|now)/i
            );

        return match?.[1]?.trim();

    }

}

export const weatherDetector =
    new WeatherDetector();
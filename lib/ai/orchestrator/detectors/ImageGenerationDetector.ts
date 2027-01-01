import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class ImageGenerationDetector extends BaseDetector {

    readonly id = "image-generation";

    readonly priority = 98;

    private readonly pattern =
        /\b(?:generate|create|make|design|draw|illustrate|render|paint|sketch)\b.{0,80}\b(?:image|picture|photo|logo|poster|wallpaper|illustration|artwork|portrait|concept art)\b|^\s*(?:image|picture|photo|portrait)\s+of\b/i;

    detect(
        context: DetectionContext
    ): IntentCandidate {

        if (!this.pattern.test(context.prompt) ||
            /\b(?:code|program|script|function|html|css|sql|algorithm)\b/i.test(context.prompt)) {
            return {
                detectorId: this.id,
                matched: false,
                confidence: 0,
                priority: this.priority,
                specificity: 1,
                deterministic: false,
                estimatedLatency: 3000,
                estimatedCost: 2,
                task: {},
            };
        }

        return {
            detectorId: this.id,
            matched: true,
            confidence: 0.99,
            priority: this.priority,
            specificity: 1,
            deterministic: false,
            estimatedLatency: 3000,
            estimatedCost: 2,
            task: {
                type: TaskType.IMAGE_GENERATION,
                capabilities: [
                    Capability.IMAGE_GENERATION,
                ],
            },
        };

    }

}

export const imageGenerationDetector =
    new ImageGenerationDetector();
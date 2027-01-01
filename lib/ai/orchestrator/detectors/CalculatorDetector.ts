import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class CalculatorDetector extends BaseDetector {

    readonly id = "calculator";

    readonly priority = 100;

    private readonly mathPattern =
        /^[0-9a-z\s+\-*/().%^,]+$/i;

    private readonly pureMathPattern =
        /^[0-9\s+\-*/().%^,pi e]+$/i;

    private readonly functionPattern =
        /^(sqrt|sin|cos|tan|asin|acos|atan|log|ln|abs|ceil|floor|round|min|max|exp)\s*\(/i;

    private readonly unitPattern =
        /^\s*([\d.]+)\s*[a-zA-Z]+\s+(?:to|in)\s+[a-zA-Z]+\s*$/i;

    private readonly currencyPattern =
        /^\s*([\d.]+)\s*[a-zA-Z]{3}\s+(?:to|in)\s+[a-zA-Z]{3}\s*$/i;

    detect(
        context: DetectionContext
    ): IntentCandidate {

        const text = context.normalizedPrompt.trim();

        const isMath =
            /[0-9]/.test(text) && this.mathPattern.test(text) &&
            (
                this.pureMathPattern.test(text) ||
                this.functionPattern.test(text)
            );

        const isUnit =
            this.unitPattern.test(text);

        const isCurrency =
            this.currencyPattern.test(text);

        if (
            !isMath &&
            !isUnit &&
            !isCurrency
        ) {
            return {
                detectorId: this.id,
                matched: false,
                confidence: 0,
                priority: this.priority,
                specificity: 1,
                deterministic: true,
                estimatedLatency: 1,
                estimatedCost: 0,
                task: {},
            };
        }

        let confidence = 0.95;

        if (isUnit) {
            confidence = 0.99;
        }

        if (isCurrency) {
            confidence = 1.0;
        }

        return {
            detectorId: this.id,
            matched: true,
            confidence,
            priority: this.priority,
            specificity: 1,
            deterministic: true,
            estimatedLatency: 1,
            estimatedCost: 0,
            task: {
                type: TaskType.MATH,
                capabilities: [
                    Capability.CALCULATOR,
                ],
            },
        };

    }

}

export const calculatorDetector =
    new CalculatorDetector();
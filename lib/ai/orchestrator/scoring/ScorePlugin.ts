import type { ModelNode } from "../types/ModelNode";
import type { ScoringContext } from "./ScoringContext";

export interface ScorePluginResult {
    name: string;

    /**
     * Normalized score.
     * Must be between 0.0 and 1.0.
     */
    value: number;

    reason: string;
}

export interface ScorePlugin {
    readonly name: string;

    calculate(
        model: ModelNode,
        context: ScoringContext
    ): ScorePluginResult;
}
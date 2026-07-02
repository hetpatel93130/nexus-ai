import type { ModelNode } from "../../types/ModelNode";
import type { ScoringContext } from "../ScoringContext";
import { BaseScorePlugin } from "../BaseScorePlugin";

export class HealthScore extends BaseScorePlugin {
    readonly name = "Health";

    protected compute(
        model: ModelNode,
        _context: ScoringContext
    ): number {
        const runtime = model.runtime;

        if (!runtime.enabled) {
            return 0;
        }

        if (!runtime.healthy) {
            return 0;
        }

        return Math.max(
            0,
            Math.min(1, runtime.successRate / 100)
        );
    }

    protected reason(
        model: ModelNode,
        _context: ScoringContext,
        value: number
    ): string {
        if (!model.runtime.enabled) {
            return "Model is disabled.";
        }

        if (!model.runtime.healthy) {
            return "Model is unhealthy.";
        }

        return `Success rate ${model.runtime.successRate.toFixed(
            1
        )}% (${Math.round(value * 100)}%).`;
    }
}
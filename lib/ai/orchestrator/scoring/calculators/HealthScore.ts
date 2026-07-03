import type { ModelNode } from "../../types/ModelNode";
import type { ScoringContext } from "../ScoringContext";
import { BaseScorePlugin } from "../BaseScorePlugin";
import { RuntimeStatisticsEngine } from "../../engines/RuntimeStatisticsEngine";
const statistics =
    new RuntimeStatisticsEngine();

export class HealthScore extends BaseScorePlugin {
    readonly name = "Health";

    protected compute(
        model: ModelNode,
        _context: ScoringContext
    ): number {
        if (!model.runtime.enabled) {
            return 0;
        }

        const score =
            statistics.getHealthScore(model);

        return score / 100;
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

        return [
            `Health: ${statistics.getHealthScore(model).toFixed(1)}`,
            `Success: ${model.runtime.successRate.toFixed(1)}%`,
            `Failures: ${model.runtime.consecutiveFailures}`,
        ].join(" | ");
    }
}
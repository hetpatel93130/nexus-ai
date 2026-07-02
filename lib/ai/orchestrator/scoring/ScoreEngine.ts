import { CapabilityScore } from "./calculators/CapabilityScore";
import { CostScore } from "./calculators/CostScore";
import { HealthScore } from "./calculators/HealthScore";
import { LatencyScore } from "./calculators/LatencyScore";
import { PreferenceScore } from "./calculators/PreferenceScore";
import { QualityScore } from "./calculators/QualityScore";

import type { ModelNode } from "../types/ModelNode";
import type { ScoreBreakdown } from "./ScoreBreakdown";
import { createBreakdown } from "./ScoreBreakdown";
import type { ScorePlugin } from "./ScorePlugin";
import type { ScoreResult } from "./ScoreResult";
import type { ScoringContext } from "./ScoringContext";

export class ScoreEngine {
    private readonly plugins: ScorePlugin[];

    constructor() {
        this.plugins = [
            new CapabilityScore(),
            new QualityScore(),
            new HealthScore(),
            new LatencyScore(),
            new CostScore(),
            new PreferenceScore(),
        ];
    }

    score(
        model: ModelNode,
        context: ScoringContext
    ): ScoreResult {
        const breakdown = createBreakdown(model.id);

        let total = 0;

        for (const plugin of this.plugins) {
            const result = plugin.calculate(model, context);

            const weight = this.getWeight(
                plugin.name,
                context
            );

            const contribution =
                result.value * weight;

            breakdown.items.push({
                name: result.name,
                score: contribution,
                reason: result.reason,
            });

            total += contribution;
        }

        total = Math.max(
            0,
            Math.min(1, total)
        );

        breakdown.total = total;

        return {
            modelId: model.id,
            total,
            breakdown,
        };
    }

    scoreAll(
        models: ModelNode[],
        context: ScoringContext
    ): ScoreResult[] {
        return models.map((model) =>
            this.score(model, context)
        );
    }

    private getWeight(
        pluginName: string,
        context: ScoringContext
    ): number {
        const weights = context.weights;

        switch (pluginName) {
            case "Capability":
                return weights.capability;

            case "Quality":
                return weights.quality;

            case "Health":
                return weights.health;

            case "Latency":
                return weights.latency;

            case "Cost":
                return weights.cost;

            case "Preference":
                return weights.preference;

            default:
                return 0;
        }
    }
}
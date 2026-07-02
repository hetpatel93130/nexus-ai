import type { ModelNode } from "../../types/ModelNode";
import type { ScoringContext } from "../ScoringContext";
import type {
    ScorePlugin,
    ScorePluginResult,
} from "../ScorePlugin";

export class CostScore implements ScorePlugin {
    readonly name = "Cost";

    calculate(
        model: ModelNode,
        _context: ScoringContext
    ): ScorePluginResult {
        const inputCost = Math.max(0, model.pricing.inputPerMillion);
        const outputCost = Math.max(0, model.pricing.outputPerMillion);

        const totalCost = inputCost + outputCost;

        let value: number;

        if (totalCost === 0) {
            value = 1.0;
        } else if (totalCost <= 0.25) {
            value = 1.0;
        } else if (totalCost <= 1) {
            value = 0.95;
        } else if (totalCost <= 3) {
            value = 0.85;
        } else if (totalCost <= 6) {
            value = 0.75;
        } else if (totalCost <= 10) {
            value = 0.60;
        } else if (totalCost <= 20) {
            value = 0.45;
        } else if (totalCost <= 40) {
            value = 0.25;
        } else {
            value = 0.10;
        }

        return {
            name: this.name,
            value,
            reason: `Combined token cost: $${totalCost.toFixed(
                2
            )} per million tokens`,
        };
    }
}
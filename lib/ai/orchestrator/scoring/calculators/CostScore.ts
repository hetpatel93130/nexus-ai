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
        context: ScoringContext
    ): ScorePluginResult {
        const { inputPerMillion, outputPerMillion } = model.pricing;
        if (inputPerMillion === null || outputPerMillion === null ||
            !Number.isFinite(inputPerMillion) || !Number.isFinite(outputPerMillion) ||
            inputPerMillion < 0 || outputPerMillion < 0) {
            return { name: this.name, value: 0.5, reason: "Pricing unknown; not treated as free." };
        }
        const estimatedCost = (inputPerMillion * context.task.estimatedTokens +
            outputPerMillion * (context.task.estimatedOutputTokens ?? 2048)) / 1_000_000;
        const totalCost = estimatedCost * 1000; // dollars per 1,000 similar requests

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
            reason: `Estimated request cost: $${estimatedCost.toFixed(6)} (configured pricing, estimated tokens)`,
        };
    }
}
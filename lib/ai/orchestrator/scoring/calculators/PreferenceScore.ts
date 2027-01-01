import type { ModelNode } from "../../types/ModelNode";
import type { ScoringContext } from "../ScoringContext";
import type {
    ScorePlugin,
    ScorePluginResult,
} from "../ScorePlugin";

export class PreferenceScore implements ScorePlugin {
    readonly name = "Preference";

    calculate(
        model: ModelNode,
        context: ScoringContext
    ): ScorePluginResult {
        let score = 0.5;
        const reasons: string[] = [];

        const preferences = context.preferences;

        if (preferences.preferredProviders?.includes(model.provider)) {
            score += 0.20;
            reasons.push("preferred provider");
        }

        if (preferences.preferredModels?.includes(model.id)) {
            score += 0.20;
            reasons.push("preferred model");
        }

        if (preferences.prioritizeSpeed) {
            score += model.scores.speed / 100 * 0.20;
            reasons.push("speed prioritized");
        }

        if (preferences.prioritizeQuality) {
            score += model.scores.reasoning / 100 * 0.10;
            score += model.scores.reliability / 100 * 0.10;
            reasons.push("quality prioritized");
        }

        if (preferences.prioritizeCost && model.pricing.inputPerMillion !== null && model.pricing.outputPerMillion !== null) {
            const totalCost =
                model.pricing.inputPerMillion +
                model.pricing.outputPerMillion;

            if (totalCost === 0) {
                score += 0.20;
            } else if (totalCost <= 2) {
                score += 0.15;
            } else if (totalCost <= 10) {
                score += 0.08;
            }

            reasons.push("cost prioritized");
        }

        score = Math.min(1, Math.max(0, score));

        return {
            name: this.name,
            value: score,
            reason:
                reasons.length > 0
                    ? reasons.join(", ")
                    : "no explicit user preferences",
        };
    }
}
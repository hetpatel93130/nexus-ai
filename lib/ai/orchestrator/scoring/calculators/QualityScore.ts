import type { ModelNode } from "../../types/ModelNode";
import type { ScoringContext } from "../ScoringContext";
import type {
    ScorePlugin,
    ScorePluginResult,
} from "../ScorePlugin";

export class QualityScore implements ScorePlugin {
    readonly name = "Quality";

    calculate(
        model: ModelNode,
        _context: ScoringContext
    ): ScorePluginResult {
        const s = model.scores;

        const value =
            s.reasoning * 0.25 +
            s.coding * 0.15 +
            s.mathematics * 0.15 +
            s.instructionFollowing * 0.15 +
            s.reliability * 0.15 +
            s.creativity * 0.10 +
            s.vision * 0.05 +
            s.speed * 0.05;

        return {
            name: this.name,
            value: Math.min(1, Math.max(0, value)),
            reason: `Overall quality score ${value.toFixed(2)} based on benchmark characteristics.`,
        };
    }
}
import { TaskType } from "../../types/Task";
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
        context: ScoringContext
    ): ScorePluginResult {
        const s = model.scores;

        let value: number;

        switch (context.task.type) {
            case TaskType.CODE:
                value =
                    s.coding * 0.50 +
                    s.reasoning * 0.20 +
                    s.instructionFollowing * 0.15 +
                    s.reliability * 0.10 +
                    s.speed * 0.05;
                break;

            case TaskType.CREATIVE:
                value =
                    s.creativity * 0.50 +
                    s.reasoning * 0.20 +
                    s.instructionFollowing * 0.15 +
                    s.reliability * 0.10 +
                    s.speed * 0.05;
                break;

            case TaskType.VISION:
                value =
                    s.vision * 0.60 +
                    s.reasoning * 0.20 +
                    s.instructionFollowing * 0.10 +
                    s.reliability * 0.10;
                break;

            case TaskType.MATH:
                value =
                    s.mathematics * 0.50 +
                    s.reasoning * 0.30 +
                    s.instructionFollowing * 0.10 +
                    s.reliability * 0.10;
                break;

            case TaskType.DOCUMENT:
            case TaskType.TRANSLATION:
            case TaskType.SUMMARIZATION:
                value =
                    s.reasoning * 0.35 +
                    s.instructionFollowing * 0.30 +
                    s.creativity * 0.15 +
                    s.reliability * 0.10 +
                    s.speed * 0.10;
                break;

            case TaskType.REASONING:
                value =
                    s.reasoning * 0.55 +
                    s.mathematics * 0.15 +
                    s.instructionFollowing * 0.15 +
                    s.reliability * 0.10 +
                    s.speed * 0.05;
                break;

            case TaskType.CHAT:
            default:
                value =
                    s.reasoning * 0.30 +
                    s.creativity * 0.25 +
                    s.instructionFollowing * 0.20 +
                    s.reliability * 0.15 +
                    s.speed * 0.10;
                break;
        }

        value /= 100;

        return {
            name: this.name,
            value: Math.max(0, Math.min(1, value)),
            reason: `${context.task.type} quality score ${value.toFixed(2)}.`,
        };
    }
}
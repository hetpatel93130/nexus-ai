import type { ModelNode } from "../types/ModelNode";
import type { ScoringContext } from "./ScoringContext";
import type {
    ScorePlugin,
    ScorePluginResult,
} from "./ScorePlugin";

export abstract class BaseScorePlugin
    implements ScorePlugin {

    abstract readonly name: string;

    calculate(
        model: ModelNode,
        context: ScoringContext
    ): ScorePluginResult {

        const value = Math.max(
            0,
            Math.min(
                1,
                this.compute(model, context)
            )
        );

        return {
            name: this.name,

            value,

            reason: this.reason(
                model,
                context,
                value
            ),
        };
    }

    protected abstract compute(
        model: ModelNode,
        context: ScoringContext
    ): number;

    protected abstract reason(
        model: ModelNode,
        context: ScoringContext,
        value: number
    ): string;
}
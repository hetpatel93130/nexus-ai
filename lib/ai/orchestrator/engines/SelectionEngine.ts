import { ScoreEngine } from "../scoring/ScoreEngine";

import type { ModelNode } from "../types/ModelNode";
import type { ScoreResult } from "../scoring/ScoreResult";
import type { ScoringContext } from "../scoring/ScoringContext";

export class SelectionEngine {
    constructor(
        private readonly scoreEngine = new ScoreEngine()
    ) { }

    rank(
        models: ModelNode[],
        context: ScoringContext
    ): ScoreResult[] {
        return models
            .map((model, index) => ({
                model,
                result: this.scoreEngine.score(
                    model,
                    context
                ),
                index,
            }))
            .sort((a, b) => {
                // Higher score first
                if (b.result.total !== a.result.total) {
                    return (
                        b.result.total -
                        a.result.total
                    );
                }

                // Higher priority first
                if (
                    b.model.priority !==
                    a.model.priority
                ) {
                    return (
                        b.model.priority -
                        a.model.priority
                    );
                }

                // Stable ordering
                return a.index - b.index;
            })
            .map((entry) => entry.result);
    }

    selectBest(
        models: ModelNode[],
        context: ScoringContext
    ): ScoreResult | undefined {
        const ranked = this.rank(
            models,
            context
        );

        return ranked[0];
    }
}
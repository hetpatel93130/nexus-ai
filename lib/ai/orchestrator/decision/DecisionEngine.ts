import { SelectionEngine } from "../engines/SelectionEngine";

import type { ModelNode } from "../types/ModelNode";
import type { ScoringContext } from "../scoring/ScoringContext";
import type { DecisionResult } from "./DecisionResult";

export class DecisionEngine {
    constructor(
        private readonly selectionEngine =
            new SelectionEngine()
    ) { }

    decide(
        models: ModelNode[],
        context: ScoringContext
    ): DecisionResult {
        const ranked =
            this.selectionEngine.rank(
                models,
                context
            );

        if (ranked.length === 0) {
            throw new Error(
                "No candidate models available for selection."
            );
        }

        const selected = ranked[0];

        const model = models.find(
            (m) => m.id === selected.modelId
        );

        if (!model) {
            throw new Error(
                `Selected model '${selected.modelId}' was not found.`
            );
        }

        return {
            model,

            ranked,

            trace: {
                modelId: selected.modelId,

                score: selected.total,

                result: selected,

                breakdown: selected.breakdown,

                reason:
                    "Selected highest ranked model based on weighted orchestration score.",

                timestamp: Date.now(),
            },

            routing: {
                total: selected.total,

                reason:
                    "Highest weighted orchestration score.",

                capability: selected.breakdown.items.find(
                    i => i.name === "Capability"
                )?.score,

                quality: selected.breakdown.items.find(
                    i => i.name === "Quality"
                )?.score,

                health: selected.breakdown.items.find(
                    i => i.name === "Health"
                )?.score,

                latency: selected.breakdown.items.find(
                    i => i.name === "Latency"
                )?.score,

                cost: selected.breakdown.items.find(
                    i => i.name === "Cost"
                )?.score,

                preference: selected.breakdown.items.find(
                    i => i.name === "Preference"
                )?.score,
            },
        };
    }
}
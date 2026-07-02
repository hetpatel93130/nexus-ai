import type { ModelNode } from "../../types/ModelNode";
import type { ScoringContext } from "../ScoringContext";
import { BaseScorePlugin } from "../BaseScorePlugin";

export class CapabilityScore extends BaseScorePlugin {
    readonly name = "Capability";

    protected compute(
        model: ModelNode,
        context: ScoringContext
    ): number {
        const required = context.task.capabilities;

        if (required.length === 0) {
            return 1;
        }

        const matched = required.filter(
            capability =>
                model.capabilities.includes(capability)
        ).length;

        return matched / required.length;
    }

    protected reason(
        model: ModelNode,
        context: ScoringContext,
        value: number
    ): string {
        const required = context.task.capabilities;

        if (required.length === 0) {
            return "No capabilities required.";
        }

        const matched = required.filter(
            capability =>
                model.capabilities.includes(capability)
        ).length;

        return `${matched}/${required.length} capabilities matched (${Math.round(
            value * 100
        )}%).`;
    }
}
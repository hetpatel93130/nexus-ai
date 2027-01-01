import type {
    ScoringContext,
    UserPreferences,
} from "./ScoringContext";

import type { ModelNode } from "../types/ModelNode";
import type { Task } from "../types/Task";

import { PolicyEngine } from "../policy/PolicyEngine";

const policyEngine =
    new PolicyEngine();

export class ScoringContextFactory {
    create(
        task: Task,
        candidateModels: ModelNode[],
        preferences: UserPreferences = {}
    ): ScoringContext {

        const policy =
            policyEngine.resolve(task);

        // The former context weight was unimplemented. Normalize the active
        // factors; context is already a hard eligibility check.
        const total = policy.capabilityWeight + policy.qualityWeight + policy.healthWeight +
            policy.latencyWeight + policy.costWeight + policy.preferenceWeight;
        return {
            task,

            candidateModels,

            weights: {
                capability: policy.capabilityWeight / total,

                quality: policy.qualityWeight / total,

                health: policy.healthWeight / total,

                latency: policy.latencyWeight / total,

                cost: policy.costWeight / total,

                preference: policy.preferenceWeight / total,

                thresholds: {
                    maxLatency: 2000,

                    minSuccessRate: 90,
                },
            },

            preferences,
        };
    }
}
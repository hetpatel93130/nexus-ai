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

        return {
            task,

            candidateModels,

            weights: {
                capability: policy.capabilityWeight,

                quality: policy.qualityWeight,

                health: policy.healthWeight,

                latency: policy.latencyWeight,

                cost: policy.costWeight,

                preference: policy.preferenceWeight,

                thresholds: {
                    maxLatency: 2000,

                    minSuccessRate: 90,
                },
            },

            preferences,
        };
    }
}
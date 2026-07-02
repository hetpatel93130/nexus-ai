import { DEFAULT_SCORE_WEIGHTS } from "./ScoreWeights";

import type {
    ScoringContext,
    UserPreferences,
} from "./ScoringContext";

import type { ModelNode } from "../types/ModelNode";
import type { Task } from "../types/Task";

export class ScoringContextFactory {
    create(
        task: Task,
        candidateModels: ModelNode[],
        preferences: UserPreferences = {}
    ): ScoringContext {
        return {
            task,
            candidateModels,
            weights: DEFAULT_SCORE_WEIGHTS,
            preferences,
        };
    }
}
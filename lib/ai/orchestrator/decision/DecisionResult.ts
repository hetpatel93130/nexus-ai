import type { ModelNode } from "../types/ModelNode";
import type { DecisionTrace } from "./DecisionTrace";

export interface DecisionResult {
    model: ModelNode;

    trace: DecisionTrace;
}
import { Capability } from "../types/Capability";
import { TaskType } from "../types/Task";

import type { DetectionContext } from "../DetectionContext";
import type { IntentCandidate } from "../IntentCandidate";

import { BaseDetector } from "./BaseDetector";

export class DocumentDetector extends BaseDetector {

    readonly id = "document";

    readonly priority = 75;

    private readonly pattern =
        /(pdf|docx|document|report|research paper|paper|markdown|md|txt|csv|excel|xlsx|spreadsheet|ppt|pptx|presentation|summarize document|analyze document)/i;

    detect(
        context: DetectionContext
    ): IntentCandidate {

        if (!this.pattern.test(context.prompt)) {
            return {
                detectorId: this.id,
                matched: false,
                confidence: 0,
                priority: this.priority,
                specificity: 0.95,
                deterministic: false,
                estimatedLatency: 2500,
                estimatedCost: 1,
                task: {},
            };
        }

        return {
            detectorId: this.id,
            matched: true,
            confidence: 0.97,
            priority: this.priority,
            specificity: 0.95,
            deterministic: false,
            estimatedLatency: 2500,
            estimatedCost: 1,
            task: {
                type: TaskType.DOCUMENT,
                capabilities: [
                    Capability.DOCUMENT_ANALYSIS,
                    Capability.LONG_CONTEXT,
                    Capability.SUMMARIZATION,
                ],
            },
        };

    }

}

export const documentDetector =
    new DocumentDetector();
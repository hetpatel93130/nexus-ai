import { Task, TaskType } from "../orchestrator/types/Task";
import type { ResponseStyle } from "./ResponseStyle";

export class ResponseStyleResolver {
    resolve(task: Task): ResponseStyle {
        switch (task.type) {
            case TaskType.CODE:
                return {
                    tone: "engineer",
                    depth: "detailed",
                    structure: "paragraph",
                    useExamples: false,
                    explainReasoning: true,
                    avoidHeadings: false,
                };

            case TaskType.MATH:
                return {
                    tone: "teacher",
                    depth: "medium",
                    structure: "paragraph",
                    useExamples: true,
                    explainReasoning: true,
                    avoidHeadings: true,
                };

            case TaskType.REASONING:
                return {
                    tone: "analytical",
                    depth: "detailed",
                    structure: "paragraph",
                    useExamples: true,
                    explainReasoning: true,
                    avoidHeadings: true,
                };

            case TaskType.VISION:
            case TaskType.DOCUMENT:
                return {
                    tone: "analytical",
                    depth: "medium",
                    structure: "paragraph",
                    useExamples: false,
                    explainReasoning: true,
                    avoidHeadings: true,
                };

            case TaskType.CREATIVE:
                return {
                    tone: "creative",
                    depth: "detailed",
                    structure: "paragraph",
                    useExamples: true,
                    explainReasoning: false,
                    avoidHeadings: true,
                };

            case TaskType.SEARCH:
                return {
                    tone: "analytical",
                    depth: "medium",
                    structure: "list",
                    useExamples: false,
                    explainReasoning: false,
                    avoidHeadings: false,
                };

            case TaskType.TRANSLATION:
                return {
                    tone: "conversation",
                    depth: "short",
                    structure: "paragraph",
                    useExamples: false,
                    explainReasoning: false,
                    avoidHeadings: true,
                };

            case TaskType.SUMMARIZATION:
                return {
                    tone: "conversation",
                    depth: "medium",
                    structure: "list",
                    useExamples: false,
                    explainReasoning: false,
                    avoidHeadings: false,
                };

            case TaskType.IMAGE_GENERATION:
                return {
                    tone: "creative",
                    depth: "short",
                    structure: "paragraph",
                    useExamples: false,
                    explainReasoning: false,
                    avoidHeadings: true,
                };

            case TaskType.CHAT:
            default:
                return {
                    tone: "conversation",
                    depth: "medium",
                    structure: "paragraph",
                    useExamples: false,
                    explainReasoning: false,
                    avoidHeadings: true,
                };
        }
    }
}
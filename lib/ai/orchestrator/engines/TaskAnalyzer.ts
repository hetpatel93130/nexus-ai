import { Capability } from "../types/Capability";
import { TaskType, type Task } from "../types/Task";
import { detectorRegistry } from "../DetectorRegistry";
import { DecisionEngine } from "../DecisionEngine";
import type { DetectionContext } from "../DetectionContext";
import type { GenerateOptions } from "../../types";

type AnalyzeContext = Pick<GenerateOptions, "messages" | "documents" | "maxTokens"> & {
    streaming?: boolean;
};

export class TaskAnalyzer {
    private readonly decisionEngine = new DecisionEngine();

    analyze(prompt: string, imageCount = 0, details?: Partial<AnalyzeContext>): Task {
        const messages = details?.messages ?? [];
        const documents = details?.documents ?? [];
        const latestUserIndex = messages.map(message => message.role).lastIndexOf("user");
        const previousUser = messages.slice(0, Math.max(0, latestUserIndex))
            .findLast(message => message.role === "user")?.content;
        const followUp = /^(?:what about|how about|and what about)\s+(?:tomorrow|today|next week)[?!.]?$/i.test(prompt.trim());
        const previousWasWeather = previousUser && /\b(?:weather|forecast|temperature|rainfall)\b/i.test(previousUser);
        // Only inherit a clear live-data intent, not arbitrary tools or image generation.
        const effectivePrompt = followUp && previousWasWeather
            ? `${previousUser!.replace(/[?!.]+$/, "").replace(/\b(?:today|tomorrow|next week|now)\s*$/i, "").trim()} ${prompt.replace(/^(?:what about|how about|and what about)\s+/i, "").replace(/[?!.]+$/, "")}`
            : prompt;
        const context: DetectionContext = {
            prompt: effectivePrompt,
            normalizedPrompt: effectivePrompt.toLowerCase(),
            imageCount,
            hasAttachments: imageCount > 0 || documents.length > 0,
            attachmentTypes: [
                ...(imageCount ? ["image"] : []),
                ...documents.map(document => document.type),
            ],
            conversationLength: messages.length || 1,
        };
        const detections = detectorRegistry.map(detector => detector.detect(context));
        const detected = this.decisionEngine.choose(detections);
        const capabilities = new Set<Capability>(detected?.capabilities ?? []);
        let type = detected?.type ?? TaskType.CHAT;
        let metadata = detected?.metadata;

        // General chat is a catch-all, not evidence against stronger mathematical intent.
        if (type === TaskType.CHAT &&
            /\b(?:math(?:ematics)?|equation|integral|derivative|calculus|algebra|geometry|probability|matrix|theorem|proof|prove|square root|solve|trigonometry)\b/i.test(prompt)) {
            type = TaskType.MATH;
            capabilities.add(Capability.MATHEMATICS);
            capabilities.add(Capability.REASONING);
        } else if (type === TaskType.CHAT &&
            /\b(?:reason through|logical reasoning|deduce|evaluate the argument|trade-offs|complex reasoning)\b/i.test(prompt)) {
            type = TaskType.REASONING;
            capabilities.add(Capability.REASONING);
        }

        if (documents.length > 0 && [TaskType.CHAT, TaskType.SUMMARIZATION].includes(type)) {
            type = TaskType.DOCUMENT;
        }
        if (documents.length > 0 || type === TaskType.DOCUMENT) {
            capabilities.add(Capability.DOCUMENT_ANALYSIS);
            capabilities.add(Capability.LONG_CONTEXT);
        }
        if (type === TaskType.CODE) capabilities.add(Capability.REASONING);

        // The existing weather endpoint supports current conditions only.
        // Forward dated forecasts to live research instead of reporting current weather as a forecast.
        if (capabilities.has(Capability.WEATHER) &&
            /\b(?:tomorrow|next week|next \d+ days|forecast|aqi|air quality)\b/i.test(effectivePrompt)) {
            capabilities.delete(Capability.WEATHER);
            metadata = undefined;
        }

        const requiresVision = imageCount > 0 || detected?.requiresVision === true;
        if (requiresVision) {
            capabilities.add(Capability.VISION);
            capabilities.add(Capability.IMAGE_UNDERSTANDING);
            capabilities.add(Capability.MULTIMODAL);
            if (/\b(?:ocr|extract text|read text)\b/i.test(prompt)) capabilities.add(Capability.OCR);
        }
        const requiresJson = detections.some(candidate =>
            candidate.matched && candidate.task.requiresJson === true);
        if (requiresJson) {
            capabilities.add(Capability.JSON);
            capabilities.add(Capability.STRUCTURED_OUTPUT);
        }
        // Tool execution isn't implemented by the provider adapter. Do not mistake
        // discussing functions/tools for calling an available tool.
        const requiresTools = detections.some(candidate =>
            candidate.matched && candidate.task.requiresTools === true);
        const requiresStreaming = details?.streaming ?? true;
        capabilities.add(Capability.CHAT);
        if (requiresStreaming) capabilities.add(Capability.STREAMING);

        // Conservative estimate, not a tokenizer. Include history, bounded document
        // context and image overhead, with output headroom checked by ContextFilter.
        const messageChars = (messages.length ? messages : [{ content: prompt }])
            .reduce((sum, message) => sum + message.content.length + 16, 0);
        const documentChars = Math.min(12000,
            documents.reduce((sum, doc) => sum + doc.text.length + doc.name.length, 0));
        return {
            prompt: effectivePrompt,
            type,
            capabilities: [...capabilities],
            estimatedTokens: Math.max(256, Math.ceil((messageChars + documentChars) / 2) + 768 + imageCount * 2048),
            estimatedOutputTokens: details?.maxTokens ??
                (type === TaskType.CODE ? 8192 :
                 [TaskType.MATH, TaskType.REASONING, TaskType.DOCUMENT, TaskType.CREATIVE].includes(type) ? 4096 : 2048),
            requiresStreaming,
            requiresVision,
            requiresJson,
            requiresTools,
            metadata,
        };
    }
}

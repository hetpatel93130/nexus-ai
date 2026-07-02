import { Capability } from "../types/Capability";
import {
    Task,
    TaskType,
} from "../types/Task";

export class TaskAnalyzer {
    analyze(prompt: string): Task {
        const text = prompt.toLowerCase();

        const capabilities = new Set<Capability>();

        let type = TaskType.CHAT;

        let requiresVision = false;

        let requiresJson = false;

        let requiresTools = false;

        // --------------------
        // Coding
        // --------------------

        if (
            /(code|program|typescript|javascript|python|java|c\+\+|react|next\.?js|bug|debug|algorithm|api)/i.test(
                text
            )
        ) {
            type = TaskType.CODE;

            capabilities.add(Capability.CODING);

            capabilities.add(Capability.REASONING);
        }

        // --------------------
        // Mathematics
        // --------------------

        if (
            /(math|equation|integral|derivative|solve|proof|calculate)/i.test(
                text
            )
        ) {
            type = TaskType.MATH;

            capabilities.add(Capability.MATHEMATICS);

            capabilities.add(Capability.REASONING);
        }

        // --------------------
        // Vision
        // --------------------

        if (
            /(image|photo|picture|ocr|diagram|screenshot|scan)/i.test(
                text
            )
        ) {
            requiresVision = true;

            capabilities.add(Capability.VISION);

            capabilities.add(
                Capability.IMAGE_UNDERSTANDING
            );

            capabilities.add(Capability.OCR);

            type = TaskType.VISION;
        }

        // --------------------
        // Documents
        // --------------------

        if (
            /(pdf|document|summarize|summary|report|research paper)/i.test(
                text
            )
        ) {
            type = TaskType.DOCUMENT;

            capabilities.add(
                Capability.DOCUMENT_ANALYSIS
            );

            capabilities.add(
                Capability.LONG_CONTEXT
            );
        }

        // --------------------
        // Translation
        // --------------------

        if (
            /(translate|translation)/i.test(text)
        ) {
            type = TaskType.TRANSLATION;

            capabilities.add(
                Capability.TRANSLATION
            );
        }

        // --------------------
        // Search
        // --------------------

        if (
            /(search|lookup|find latest|news)/i.test(
                text
            )
        ) {
            type = TaskType.SEARCH;

            capabilities.add(Capability.SEARCH);
        }

        // --------------------
        // JSON
        // --------------------

        if (
            /(json|schema|structured output)/i.test(
                text
            )
        ) {
            requiresJson = true;

            capabilities.add(Capability.JSON);

            capabilities.add(
                Capability.STRUCTURED_OUTPUT
            );
        }

        // --------------------
        // Tools
        // --------------------

        if (
            /(tool|function call|function calling|mcp)/i.test(
                text
            )
        ) {
            requiresTools = true;

            capabilities.add(
                Capability.TOOL_USE
            );

            capabilities.add(
                Capability.FUNCTION_CALLING
            );
        }

        capabilities.add(Capability.CHAT);

        capabilities.add(Capability.STREAMING);

        return {
            prompt,

            type,

            capabilities: [...capabilities],

            estimatedTokens:
                Math.max(
                    256,
                    Math.ceil(prompt.length * 1.5)
                ),

            requiresStreaming: true,

            requiresVision,

            requiresJson,

            requiresTools,
        };
    }
}
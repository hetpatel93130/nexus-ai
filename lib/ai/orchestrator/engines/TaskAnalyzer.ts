import { Capability } from "../types/Capability";
import {
    Task,
    TaskType,
} from "../types/Task";
import { detectorRegistry } from "../DetectorRegistry";
import { DecisionEngine } from "../DecisionEngine";
import type { DetectionContext } from "../DetectionContext";
import type { TaskMetadata } from "../types/Task";
export class TaskAnalyzer {
    private readonly decisionEngine =
        new DecisionEngine();
    analyze(
        prompt: string,
        imageCount = 0
    ): Task {
        const text = prompt.toLowerCase();

        const context: DetectionContext = {
            prompt,
            normalizedPrompt: text,
            imageCount,
            hasAttachments: imageCount > 0,
            attachmentTypes: [],
            conversationLength: 1,
        };

        const detections =
            detectorRegistry.map(detector =>
                detector.detect(context)
            );

        const detectedTask =
            this.decisionEngine.choose(
                detections
            );
       

        const capabilities =
            new Set<Capability>(
                detectedTask?.capabilities ?? []
            );

        let type =
            detectedTask?.type ??
            TaskType.CHAT;

        const detectorMatched =
            detectedTask !== null;

        let requiresVision =
            detectedTask?.requiresVision ??
            false;

        let requiresJson =
            detectedTask?.requiresJson ??
            false;

        let requiresTools =
            detectedTask?.requiresTools ??
            false;

        let metadata =
            detectedTask?.metadata;
        if (detectedTask?.capabilities) {
            for (const capability of detectedTask.capabilities) {
                capabilities.add(capability);
            }
        }
        if (
            !detectorMatched &&
            /(code|coding|program|typescript|javascript|python|java|kotlin|swift|c#|c\+\+|rust|go|react|next\.?js|node|api|bug|debug|fix|refactor|implementation|architecture|terminal|git|sql|database|regex|docker|kubernetes|algorithm|leetcode|competitive programming|dsa|data structure)/i.test(
                text
            )
        ) {
            type = TaskType.CODE;

            capabilities.add(Capability.CODING);
            capabilities.add(Capability.REASONING);
        }
        // --------------------
        // Calculator
        // --------------------

        const calculatorIntent =
            this.isCalculatorExpression(text);

        if (!detectorMatched && calculatorIntent) {

            type = TaskType.MATH;

            capabilities.add(
                Capability.CALCULATOR
            );

        }

        // --------------------
        // Mathematics
        // --------------------

        if (
            !detectorMatched &&
            /(math|mathematics|equation|integral|derivative|differentiate|integration|limit|calculus|probability|statistics|calculate|solve|proof|theorem|matrix|linear algebra|algebra|geometry|trigonometry|physics|chemistry|algorithm|complexity|dynamic programming|graph theory|recursion|optimization|logic|reasoning)/i.test(
                text
            )
        ) {
            type = TaskType.MATH;

            capabilities.add(Capability.MATHEMATICS);
            capabilities.add(Capability.REASONING);
        }

        // --------------------
        // Vision / OCR
        // --------------------

        // --------------------
        // Vision / OCR
        // --------------------

        const imageUnderstandingRequest =
            requiresVision ||
            imageCount > 0 ||
            /(image|photo|picture|ocr|diagram|screenshot|scan|camera|chart|graph)/i.test(
                text
            );

        if (imageUnderstandingRequest) {
            requiresVision = true;

            if (!detectorMatched) {
                type = TaskType.VISION;
            }

            capabilities.add(Capability.VISION);
            capabilities.add(Capability.IMAGE_UNDERSTANDING);
            capabilities.add(Capability.MULTIMODAL);

            if (
                /(ocr|scan|extract text|read text)/i.test(text)
            ) {
                capabilities.add(Capability.OCR);
            }
        }
        // --------------------
        // Image Generation
        // --------------------

        if (
            !detectorMatched &&
            /(generate image|create image|draw|illustrate|render|logo|poster|wallpaper|concept art|photorealistic|image generation)/i.test(
                text
            )
        ) {
            type = TaskType.IMAGE_GENERATION;

            capabilities.add(Capability.IMAGE_GENERATION);
            capabilities.add(Capability.MULTIMODAL);
        }
        // --------------------
        // Documents
        // --------------------

        if (
            !detectorMatched &&
            /(pdf|docx|document|report|research|paper|markdown|txt|csv|excel|spreadsheet|ppt|presentation|summarize|summary)/i.test(
                text
            )
        ) {
            type = TaskType.DOCUMENT;

            capabilities.add(Capability.DOCUMENT_ANALYSIS);
            capabilities.add(Capability.LONG_CONTEXT);
            capabilities.add(Capability.SUMMARIZATION);
        }

        // --------------------
        // Translation
        // --------------------

        if (
            !detectorMatched &&
            /(translate|translation|language)/i.test(text)
        ) {
            type = TaskType.TRANSLATION;

            capabilities.add(Capability.TRANSLATION);
        }

        // --------------------
        // Search / Research
        // --------------------

        // --------------------
        // Live Search / Web
        // --------------------

        const searchIntent =
            /(search|lookup|find|research|internet|web)/i.test(text);

        const newsIntent =
            /(latest|breaking|recent|news|updates?|announcement|release|launch|conference|event)/i.test(text);

        const sportsIntent =
            /(score|scores|match|matches|fixture|fixtures|standings|table|ranking|rankings|result|results|winner|won|lost|draw|vs|versus|schedule|fifa|world cup|football|soccer|cricket|ipl|champions league|ucl|laliga|premier league|serie a|bundesliga|nba|nfl|mlb|wimbledon|roland garros|us open|formula ?1|f1)/i.test(text);

        const financeIntent =
            /(stock|stocks|share price|market|nasdaq|dow jones|sensex|nifty|crypto|bitcoin|ethereum|earnings|exchange rate|currency|usd|eur|inr|gbp)/i.test(text);

        const weatherIntent =
            /(weather|forecast|temperature|humidity|rain|rainfall|storm|thunderstorm|wind|aqi|air quality|climate)/i.test(text);

        const travelIntent =
            /(flight|train|bus|traffic|road condition|delay)/i.test(text);

        const mapsIntent =
            /(near me|nearby|nearest|directions?|route|navigate|navigation|distance between|how far|restaurants?|restaurant|hotels?|hotel|cafes?|cafe|coffee|hospital|hospitals|atm|atms|bank|banks|petrol pump|gas station|fuel station|airport|airports|railway station|bus station|pharmacy|medical store|mall|shopping mall|supermarket|park|museum|tourist attraction|place to visit)/i.test(
                text
            );

        const needsLiveSearch =
            searchIntent ||
            newsIntent ||
            sportsIntent ||
            financeIntent ||
            weatherIntent ||
            travelIntent;
        if (!detectorMatched && mapsIntent) {
            type = TaskType.MAPS;

            capabilities.add(Capability.MAPS);
        }
        if (!detectorMatched && needsLiveSearch) {

            type = TaskType.SEARCH;

            capabilities.add(Capability.SEARCH);

            if (weatherIntent) {
                capabilities.add(Capability.WEATHER);
            }
        }
        if (weatherIntent) {

            const locationMatch =
                prompt.match(
                    /\b(?:in|at|for)\s+([A-Za-z\s]+?)(?:\?|$|today|tomorrow|now)/i
                ) ??
                prompt.match(
                    /\b(?:weather|forecast|temperature|humidity|rain)\s+([A-Za-z\s]+?)(?:\?|$|today|tomorrow|now)/i
                );

            const location = locationMatch?.[1]?.trim();

            if (!metadata && location) {
                metadata = {
                    weather: {
                        location,
                    },
                };
            }
        }

        // --------------------
        // Structured Output
        // --------------------

        if (
            /(json|schema|yaml|xml|structured output)/i.test(
                text
            )
        ) {
            requiresJson = true;

            capabilities.add(Capability.JSON);
            capabilities.add(Capability.STRUCTURED_OUTPUT);
        }

        // --------------------
        // Tool Use / Agents
        // --------------------

        if (
            /(tool|function|function calling|tool calling|mcp|agent)/i.test(
                text
            )
        ) {
            requiresTools = true;

            capabilities.add(Capability.TOOL_USE);
            capabilities.add(Capability.FUNCTION_CALLING);
            capabilities.add(Capability.AGENT);
        }

        // --------------------
        // Creative Writing
        // --------------------

        if (
            /(story|poem|essay|blog|linkedin|caption|tweet|creative|script|novel|lyrics)/i.test(
                text
            )
        ) {
            capabilities.add(Capability.CREATIVE_WRITING);
        }

        // --------------------
        // Summarization
        // --------------------

        if (
            /(summarize|summary|tldr|brief|condense|shorten)/i.test(
                text
            )
        ) {
            capabilities.add(Capability.SUMMARIZATION);
        }

        capabilities.add(Capability.CHAT);
        capabilities.add(Capability.STREAMING);



        return {
            prompt,

            type,

            capabilities: [...capabilities],

            estimatedTokens: Math.max(
                256,
                Math.ceil(prompt.length * 1.5)
            ),

            requiresStreaming: true,

            requiresVision,

            requiresJson,

            requiresTools,

            metadata,
        };
    }
    private isCalculatorExpression(
        text: string
    ): boolean {

        const mathExpression =
            /^[0-9a-z\s+\-*/().%^,]+$/i.test(text) &&
            (
                /^[0-9\s+\-*/().%^,pi e]+$/i.test(text) ||
                /^(sqrt|sin|cos|tan|asin|acos|atan|log|ln|abs|ceil|floor|round|min|max|exp)\s*\(/i.test(text)
            );

        const unitConversion =
            /^\s*[\d.]+\s*[a-zA-Z]+\s+(?:to|in)\s+[a-zA-Z]+\s*$/i.test(text);

        return (
            mathExpression ||
            unitConversion
        );
    }
}
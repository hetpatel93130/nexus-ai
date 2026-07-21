import { Capability } from "../types/Capability";
import {
    Task,
    TaskType,
} from "../types/Task";

export class TaskAnalyzer {
    analyze(
        prompt: string,
        imageCount = 0
    ): Task {
        const text = prompt.toLowerCase();
        const hasImages = imageCount > 0;

        const capabilities = new Set<Capability>();

        let type = TaskType.CHAT;

        let requiresVision = false;
        let requiresJson = false;
        let requiresTools = false;

        // --------------------
        // Coding / Debugging
        // --------------------

        if (
            /(code|coding|program|typescript|javascript|python|java|kotlin|swift|c#|c\+\+|rust|go|react|next\.?js|node|api|bug|debug|fix|refactor|implementation|architecture|terminal|git|sql|database|regex|docker|kubernetes|algorithm|leetcode|competitive programming|dsa|data structure)/i.test(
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
            hasImages ||
            /(image|photo|picture|ocr|diagram|screenshot|scan|camera|chart|graph)/i.test(
                text
            );

        if (imageUnderstandingRequest) {
            requiresVision = true;

            type = TaskType.VISION;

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
        if (mapsIntent) {
            type = TaskType.MAPS;

            capabilities.add(Capability.MAPS);
        }
        if (needsLiveSearch) {
            type = TaskType.SEARCH;

            capabilities.add(Capability.SEARCH);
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

            images: undefined,

            metadata: undefined,
        };
    }
}
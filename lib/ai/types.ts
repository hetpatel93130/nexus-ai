import type { NativeToolCall, NativeToolOptions } from "./orchestrator/planning/NativeToolPlanner";
import type { Verification } from "./orchestrator/engines/VerificationEngine";
import type { Document } from "./documents/types/Document";
import type { TaskType } from "./types/TaskType";
export interface ChatMessage {
    role: "system" | "user" | "assistant";
    content: string;
}

export interface ImageAttachment {
    id: string;

    mimeType: string;

    data: string;

    name?: string;

    size?: number;

    width?: number;

    height?: number;
}

export interface TokenUsage { promptTokens:number; completionTokens:number; totalTokens:number; }

export interface GenerateOptions {
    /**
     * Exact provider model name.
     * Filled automatically by the AIOrchestrator.
     */
    userId?: string;
    imageAdmission?: boolean;
    signal?: AbortSignal;
    toolEvidence?: string;
    contextPrepared?: boolean;
    reportUsage?: (usage:TokenUsage)=>void;
    requestStreamUsage?: boolean;
    rateCeiling?: {prompt:number;completion:number};
    model?: string;
    task?: TaskType;

    messages: ChatMessage[];

    /**
     * Optional image attachments.
     * Providers that support vision will consume these.
     * Text-only providers simply ignore them.
     */
    images?: ImageAttachment[];

    /**
     * Parsed uploaded documents.
     * These are converted into AI context before generation.
     */
    documents?: Document[];

    location?: {
        latitude: number;
        longitude: number;
    };

    temperature?: number;

    maxTokens?: number;
}

export interface AIResponse {
    /**
     * Text response.
     * Empty for image generation.
     */
    text: string;

    /**
     * Generated image URL.
     */
    imageUrl?: string;

    /**
     * Generated base64 image.
     */
    imageBase64?: string;
    imageMediaType?: string;

    /**
     * Revised prompt returned by the image model.
     */
    revisedPrompt?: string;

    metadata?: {
        provider: string;

        model: string;

        apiModel: string;

        places?: Array<{name:string;address:string;rating?:number;url?:string}>;
        maps?: {
            type: "directions" | "place";
            url: string;
            origin?: string;
            destination?: string;
            placeName?: string;
        };
        weather?: {
            location: string;

            temperature: number;

            feelsLike: number;

            humidity: number;

            windSpeed: number;

            condition: string;

            icon: string;
        };
        sources?: {
            title: string;
            url: string;
            content?: string;
            verification?: Verification;
        omittedContextMessages?: number;
        imageQuoteUSD?: number;
        truncated?: boolean;
        usage?: TokenUsage;
        estimatedTokenCostUSD?: number;
        score?: number;
        }[];

        verification?: Verification;
        omittedContextMessages?: number;
        imageQuoteUSD?: number;
        imageActualCostUSD?: number;
        imageMediaType?: string;
        truncated?: boolean;
        usage?: TokenUsage;
        estimatedTokenCostUSD?: number;
        score?: number;

        latency?: number;

        fallback?: boolean;

        routing?: {
            capability?: number;

            quality?: number;

            health?: number;

            latency?: number;

            cost?: number;

            preference?: number;

            total?: number;

            reason?: string;
        };
    };
}

export interface AIProvider {
    readonly name: string;
    planTools?(options: NativeToolOptions): Promise<NativeToolCall[]>;

    generate(
        options: GenerateOptions
    ): Promise<AIResponse>;

    generateStream(
        options: GenerateOptions
    ): AsyncGenerator<string>;
}
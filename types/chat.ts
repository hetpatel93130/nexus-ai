export interface ChatAttachment {
    id: string;

    name: string;

    type: string;

    size: number;

    url: string;

    file: File;
}
export interface MessageSource {
    title: string;

    url: string;

    content?: string;

    score?: number;
}
export interface MessageMap {
    type: "directions" | "place";
    url: string;
    origin?: string;
    destination?: string;
    placeName?: string;
}

export interface Message {
    id: number;

    message: string;

    activity?: string;
    imageRequest?: boolean;
    titlePinned?: boolean;
    rating?: "up" | "down";
    stopped?: boolean;
    sender: "user" | "ai";

    attachments?: ChatAttachment[];

    image?: {
        url?: string;
        base64?: string;
        mediaType?: string;
        revisedPrompt?: string;
    };

    status?:
    | "thinking"
    | "streaming"
    | "complete"
    | "error";

    routing?: {
        provider: string;

        model: string;

        apiModel: string;

        task?: string;
        omittedContextMessages?: number;
        score: number;

        latency?: number;

        fallback: boolean;

        sources?: MessageSource[];

        places?: Array<{name:string;address:string;rating?:number;url?:string}>;
        maps?: MessageMap;

        weather?: {
            location: string;

            temperature: number;

            feelsLike: number;

            humidity: number;

            windSpeed: number;

            condition: string;

            icon: string;
        };
        calculator?: {
            expression: string;
            result: string;
            category: "math" | "unit" | "currency";

            currencyConversion?: {amount:number;from:string;to:string;rate:number};
            unitConversion?: {
                value: number;
                from: string;
                to: string;
                result: number;
            };
        };
    };
}

export interface ChatSession {
    id: string;

    title: string;

    messages: Message[];

    createdAt: number;
}

export interface Conversation {
    id: number;

    title: string;

    messages: Message[];
}
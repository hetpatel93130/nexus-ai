export type ResponseTone =
    | "conversation"
    | "teacher"
    | "engineer"
    | "creative"
    | "analytical";

export type ResponseDepth =
    | "short"
    | "medium"
    | "detailed";

export type ResponseStructure =
    | "paragraph"
    | "list"
    | "table";

export interface ResponseStyle {
    tone: ResponseTone;

    depth: ResponseDepth;

    structure: ResponseStructure;

    useExamples: boolean;

    explainReasoning: boolean;

    avoidHeadings: boolean;
}
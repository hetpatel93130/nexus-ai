export interface ProviderMetadata {
    id: string;

    name: string;

    website?: string;

    authentication: "apikey" | "oauth" | "local";

    supportsStreaming: boolean;

    supportsVision: boolean;

    supportsToolCalling: boolean;

    supportsModelDiscovery: boolean;

    enabled: boolean;
}
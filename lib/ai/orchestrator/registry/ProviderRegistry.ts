import {
    createHealth,
    type ProviderHealth,
} from "../types/ProviderHealth";

import type { AIProvider } from "../../types";

export class ProviderRegistry {
    private readonly providers = new Map<
        string,
        AIProvider
    >();

    private readonly health = new Map<
        string,
        ProviderHealth
    >();

    register(provider: AIProvider) {
        this.providers.set(
            provider.name,
            provider
        );

        this.health.set(
            provider.name,
            createHealth(provider.name)
        );
    }

    get(name: string) {
        return this.providers.get(name);
    }

    getAll(): AIProvider[] {
        return Array.from(
            this.providers.values()
        );
    }

    getHealth(name: string) {
        return this.health.get(name);
    }

    getAllHealth() {
        return Array.from(
            this.health.values()
        );
    }

    has(name: string) {
        return this.providers.has(name);
    }
}
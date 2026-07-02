import { ProviderRegistry } from "../registry/ProviderRegistry";

import type { ModelNode } from "../types/ModelNode";
import type { AIProvider } from "../../types";

export class ProviderResolver {
    constructor(
        private readonly registry: ProviderRegistry
    ) { }

    resolve(model: ModelNode): AIProvider {
        const provider = this.registry.get(
            model.provider
        );

        if (!provider) {
            throw new Error(
                `Provider '${model.provider}' is not registered.`
            );
        }

        return provider;
    }
}
import { Capability } from "../types/Capability";
import type { ModelNode } from "../types/ModelNode";

export class CapabilityRegistry {
    /**
     * Returns every model supporting a capability.
     */
    filterByCapability(
        models: ModelNode[],
        capability: Capability
    ): ModelNode[] {
        return models.filter(model =>
            model.capabilities.includes(capability)
        );
    }

    /**
     * Returns models supporting every requested capability.
     */
    filterByCapabilities(
        models: ModelNode[],
        capabilities: Capability[]
    ): ModelNode[] {
        if (capabilities.length === 0) {
            return models;
        }

        return models.filter(model =>
            capabilities.every(capability =>
                model.capabilities.includes(capability)
            )
        );
    }

    /**
     * Checks whether a model satisfies a capability.
     */
    hasCapability(
        model: ModelNode,
        capability: Capability
    ): boolean {
        return model.capabilities.includes(capability);
    }

    /**
     * Returns the union of capabilities supported by all models.
     */
    getCapabilities(
        models: ModelNode[]
    ): Capability[] {
        return [...new Set(
            models.flatMap(model => model.capabilities)
        )];
    }
}
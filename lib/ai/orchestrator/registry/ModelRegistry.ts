import type { ModelNode } from "../types/ModelNode";

export class ModelRegistry {
    private readonly models = new Map<
        string,
        ModelNode
    >();

    register(model: ModelNode): void {
        this.models.set(
            model.id,
            model
        );
    }

    registerAll(
        models: ModelNode[]
    ): void {
        for (const model of models) {
            this.register(model);
        }
    }

    get(
        id: string
    ): ModelNode | undefined {
        return this.models.get(id);
    }

    getAll(): ModelNode[] {
        return Array.from(
            this.models.values()
        );
    }

    has(
        id: string
    ): boolean {
        return this.models.has(id);
    }

    remove(
        id: string
    ): boolean {
        return this.models.delete(id);
    }

    clear(): void {
        this.models.clear();
    }

    getByProvider(
        provider: string
    ): ModelNode[] {
        return this.getAll().filter(
            (model) =>
                model.provider === provider
        );
    }

    getEnabled(): ModelNode[] {
        return this.getAll().filter(
            (model) =>
                model.runtime.enabled
        );
    }

    getHealthy(): ModelNode[] {
        return this.getAll().filter(
            (model) =>
                model.runtime.enabled &&
                model.runtime.healthy &&
                !model.runtime.probeInFlight
        );
    }

    getAvailable(): ModelNode[] {
        return this.getHealthy();
    }
}
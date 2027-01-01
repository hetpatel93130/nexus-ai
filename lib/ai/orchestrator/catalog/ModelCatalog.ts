import type { ModelNode } from "../types/ModelNode";

export class ModelCatalog {
    private readonly models = new Map<string, ModelNode>();

    register(...models: ModelNode[]): void {
        for (const model of models) {
            if([...this.models.values()].some(existing=>existing.id!==model.id&&existing.provider===model.provider&&existing.apiModel===model.apiModel)) {
                throw new Error("Duplicate model endpoint: use the existing model ID to override its profile.");
            }
            this.models.set(model.id, model);
        }
    }

    get(id: string): ModelNode | undefined {
        return this.models.get(id);
    }

    getAll(): ModelNode[] {
        return [...this.models.values()];
    }

    getByProvider(provider: string): ModelNode[] {
        return this.getAll().filter(
            model => model.provider === provider
        );
    }

    has(id: string): boolean {
        return this.models.has(id);
    }

    clear(): void {
        this.models.clear();
    }

    size(): number {
        return this.models.size;
    }
}
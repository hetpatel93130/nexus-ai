import { AIManager } from "./manager";

import { GeminiProvider } from "./providers/gemini";
import { GroqProvider } from "./providers/groq";

import { AIOrchestrator } from "./orchestrator/AIOrchestrator";

import { AIRouter } from "./orchestrator/routing/AIRouter";

import { RetryManager } from "./orchestrator/engines/RetryManager";

import { ProviderResolver } from "./orchestrator/runtime/ProviderResolver";

import { ProviderRegistry } from "./orchestrator/registry/ProviderRegistry";
import { ModelRegistry } from "./orchestrator/registry/ModelRegistry";

import { ModelCatalog } from "./orchestrator/catalog/ModelCatalog";

const providerRegistry = new ProviderRegistry();

providerRegistry.register(new GeminiProvider());
providerRegistry.register(new GroqProvider());

const modelCatalog = new ModelCatalog();

/*
 * Register all models here.
 *
 * Example:
 *
 * modelCatalog.register(
 *     gemini25Flash,
 *     groqLlama70B,
 * );
 */

const modelRegistry = new ModelRegistry();

modelRegistry.registerAll(
    modelCatalog.getAll()
);

const providerResolver =
    new ProviderResolver(
        providerRegistry
    );

const orchestrator =
    new AIOrchestrator(
        modelRegistry,
        providerResolver,
        new RetryManager()
    );

const router =
    new AIRouter(
        orchestrator
    );

export const aiManager =
    new AIManager(router);
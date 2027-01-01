import { AIManager } from "./manager";

import { AIOrchestrator } from "./orchestrator/AIOrchestrator";
import { AIRouter } from "./orchestrator/routing/AIRouter";

import { RetryManager } from "./orchestrator/engines/RetryManager";
import { TaskAnalyzer } from "./orchestrator/engines/TaskAnalyzer";
import { HealthEngine } from "./orchestrator/engines/HealthEngine";

import { ProviderResolver } from "./orchestrator/runtime/ProviderResolver";

import { ProviderRegistry } from "./orchestrator/registry/ProviderRegistry";
import { ModelRegistry } from "./orchestrator/registry/ModelRegistry";

import { ModelCatalog } from "./orchestrator/catalog/ModelCatalog";
import { parseModelManifest } from "./orchestrator/catalog/ValidatedCatalog";
import ProviderCatalog from "./orchestrator/catalog/providers";

import { ScoringContextFactory } from "./orchestrator/scoring/ScoringContextFactory";

import { DecisionEngine } from "./orchestrator/decision/DecisionEngine";
import { MetricsEngine } from "./orchestrator/engines/MetricsEngine";
import { ContextFilter } from "./orchestrator/engines/ContextFilter";

const healthEngine =
    new HealthEngine();
const FORCE_PROVIDER =
    process.env.FORCE_PROVIDER;

const providerRegistry =
    new ProviderRegistry();

const modelCatalog =
    new ModelCatalog();

/**
 * Register every provider and
 * every model automatically.
 */
for (const entry of ProviderCatalog) {

    providerRegistry.register(
        entry.provider
    );

    modelCatalog.register(
        ...entry.models
    );
}

const manifest = process.env.NEXUS_MODEL_CATALOG_JSON;
if (manifest) {
    const reviewed = parseModelManifest(manifest);
    if (process.env.NEXUS_MODEL_CATALOG_MODE === "replace") modelCatalog.clear();
    modelCatalog.register(...reviewed);
}

const modelRegistry =
    new ModelRegistry();

modelRegistry.registerAll(
    modelCatalog.getAll()
);

const analyzer =
    new TaskAnalyzer();

const contextFactory =
    new ScoringContextFactory();

const decisionEngine =
    new DecisionEngine();

const retryManager =
    new RetryManager();
const metricsEngine =
    new MetricsEngine();
const contextFilter =
    new ContextFilter(0.05);

const providerResolver =
    new ProviderResolver(
        providerRegistry
    );

const orchestrator =
    new AIOrchestrator(
        modelRegistry,
        providerResolver,
        analyzer,
        contextFactory,
        decisionEngine,
        retryManager,
        healthEngine,
        metricsEngine,
        contextFilter
    );

const router =
    new AIRouter(
        orchestrator
    );

export const aiManager =
    new AIManager(
        router
    );
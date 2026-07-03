import { OpenRouterProvider } from "../../../providers/openrouter";

import OpenRouterModels from "../models/openrouter";

export default {
    provider: new OpenRouterProvider(),

    models: OpenRouterModels,
};
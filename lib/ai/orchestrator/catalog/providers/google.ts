import { GeminiProvider } from "../../../providers/gemini";

import GeminiModels from "../models/gemini";

export default {
    provider: new GeminiProvider(),

    models: GeminiModels,
};
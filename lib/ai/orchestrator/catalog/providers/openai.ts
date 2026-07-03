import { OpenAIProvider } from "../../../providers/openai";

import OpenAIModels from "../models/openai";

export default {
    provider: new OpenAIProvider(),

    models: OpenAIModels,
};
import { GroqProvider } from "../../../providers/groq";

import GroqModels from "../models/groq";

export default {
    provider: new GroqProvider(),

    models: GroqModels,
};
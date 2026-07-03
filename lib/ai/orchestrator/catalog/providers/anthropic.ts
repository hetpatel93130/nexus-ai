import { AnthropicProvider } from "../../../providers/anthropic";
import AnthropicModels from "../models/anthropic";

export default {
    provider: new AnthropicProvider(),
    models: AnthropicModels,
};
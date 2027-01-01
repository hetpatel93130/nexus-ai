# Nexus economy catalog — 2027-01-01

The normal application catalog now registers the following models through the existing OpenRouter key. The listed rates are public, standard advertised USD per million text tokens, not a guarantee of final billed cost. No live calls or credential validation were performed. Input/output capacity is locally restricted to 131,072/8,192 tokens regardless of the larger vendor windows.

| Model | Input | Output | Source |
|---|---:|---:|---|
| GPT-6 Luna | 0.10 | 0.50 | https://openrouter.ai/openai/gpt-6-luna |
| Claude Haiku 5.5 | 0.10 | 0.50 | https://openrouter.ai/anthropic/claude-haiku-5.5 |
| Gemini 2.5 Flash Lite | 0.10 | 0.40 | https://openrouter.ai/google/gemini-2.5-flash-lite |
| Gemini 3.1 Flash Lite | 0.25 | 1.50 | https://openrouter.ai/google/gemini-3.1-flash-lite |
| DeepSeek V4 Flash 0731 | 0.0458 | 0.27 | https://openrouter.ai/deepseek/deepseek-v4-flash-0731 |
| Qwen3.7 Plus | 0.32 | 1.28 | https://openrouter.ai/qwen/qwen3.7-plus |

DeepSeek V4 Pro is no longer registered by default. Existing reviewed environment manifests remain supported, including explicit replace mode. New defaults are not paid benchmarks: task-specific scores are transparent, qualitative priors. Run the staging suite before assuming superiority. Chat requests use low reasoning effort for GPT-6 Luna, Haiku 5.5 and Gemini 3.1 Flash Lite, and restrict OpenRouter endpoint text rates using provider.max_price. The estimated default $0.05 request exposure cap reserves for retries; it is not a hard billing guarantee. Provider credit restrictions remain necessary. See https://openrouter.ai/docs/guides/routing/provider-selection.

## HD images (staging only until enabled)

Both profiles use the documented dedicated OpenRouter Images API, one output, a 120-second timeout and no automatic application-level paid retries. Direct OpenAI profiles are still supported. 
- GPT Image 2.6 Flare: low/medium explicit quality, 1024x1024 or 1536x1024/1024x1536. Published image output rate $30/M tokens. Internal provisional admission estimates $0.035 low, $0.095 medium (budget allocations, not verified per-image prices). High is excluded because its live cost is unverified under the default $0.10 limit. Source: https://openrouter.ai/api/v1/images/models/openai/gpt-image-2.6-flare/endpoints and https://developers.openai.com/api/docs/guides/image-generation.
- Gemini Nano Banana 3: 1K default, 2K for explicitly HD/high-quality requests; native aspect ratio, no unsupported quality parameter. Published image output estimates $0.0336 for 1K, $0.0504 for 2K; budget estimates $0.045 and $0.065 respectively include provisional headroom. Source: https://ai.google.dev/gemini-api/docs/pricing#gemini-nano-banana-3 and https://openrouter.ai/api/v1/images/models/google/gemini-nano-banana-3/endpoints.

The quality selector uses heuristic routing preferences pending benchmarks. Cost estimates can be exceeded by real token usage and billing fees: use gateway credit limits and compare provider-reported actual cost before public rollout. Image generation remains feature-gated off, requires working credentials and, for free users, a trusted network signal; it observes the new shared lifetime allowance (3 images) and daily/active quotas. In a staging environment, set NEXUS_IMAGE_GENERATION_ENABLED=true after reviewing the release gates; no additional provider key is needed for the default OpenRouter profiles. NEXUS_IMAGE_CATALOG_JSON replaces the built-in image catalog if set. The chat UI renders image events and offers download; generated image bytes are not persisted in saved chat history. Actual provider integration and image quality remain to be verified in staging. See NEXUS_PRO.md.

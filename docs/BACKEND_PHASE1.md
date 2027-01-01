# Nexus AI — backend foundation checkpoint

This revision upgrades the uploaded source without redesigning the UI. It is a foundation checkpoint, not a production-readiness claim.

## Implemented
- Tightened intent detectors and eliminated the always-matching chat detector's suppression of mathematical/reasoning categorization. Added current-weather follow-up handling and awareness of attachments and history.
- Estimated context from the full conversation and bounded document input, reserved adaptive output budget, used a hard context/output-window check. Estimates are deliberately conservative heuristics, not exact model tokenizers.
- Unknown pricing is represented as unknown rather than free; estimated request cost replaces the raw sum of model input/output prices. Active scoring weights are normalized. Static model quality values are still unverified.
- Corrected double-counted failures, real streaming completion latency and first-token latency. Added a process-local single recovery probe after cooldown.
- Classified structured provider errors, disabled layered SDK retries, bounded model attempts and retries, stopped retrying after visible streaming output, passed cancellation to LLM/image providers, and added a 120-second request deadline for signal-aware providers.
- Produced NDJSON with a single terminal event, safe errors and pull-based streaming. Fixed the existing client transport's split-event and multipart-location bugs. No visual layout or UI design change was made.
- Validated message roles, size, coordinates and attachment count/total file size. Bound optional memory retrieval to a server-derived signed-in user ID. Memory retrieval failures do not break basic chat.
- Bounded, relevance-ranked document excerpts and removed duplicate privileged document injection. Untrusted excerpts are not system messages. This is a mitigation, not complete prompt-injection protection.
- Corrected three-letter unit vs currency detection and preserved currency metadata.
- Made the optional Maps key check lazy so it no longer prevents unrelated chat startup.
- Added a gated single-image policy using the existing OpenAI-compatible image adapter. Base64-only responses are recognized. Default medium quality at 1024x1024; choose portrait or landscape when requested; explicit high-detail requests use high quality, explicit draft requests use low quality. Existing generation UI remains disabled.

## Configuration
- Existing OpenRouter catalog is unchanged (DeepSeek and Qwen entries); live model IDs, prices, capabilities, and quality must be validated before expansion.
- Image generation is OFF unless `NEXUS_IMAGE_GENERATION_ENABLED=true`. Existing `OPENAI_API_KEY` is required. `NEXUS_IMAGE_MODEL` can override the existing `gpt-image-1` default with a compatible configured model; do not assume different models have identical cost or parameter support.
- Do not enable public paid image generation until account/guest quotas, atomic budget reservation, abuse prevention, provider price validation, and metering are in place.
- No paid API calls or live database operations were used by the regression suite.

## Verification
Use Node 24 and install the lockfile dependencies:
```sh
npm ci
npm run test:backend
npx tsc --noEmit
npm run build
```
The backend test suite exercises the actual modules with mock response providers and no paid services.

## Next milestones (required before calling Nexus production-ready)
1. Define guest vs signed-in message and image limits; enforce shared durable cost/quota reservations, concurrency and anonymous-abuse rules on all paid API routes.
2. Persist model/provider/account health across instances (the current half-open state is per-process); add distributed scheduling, attempt-level errors and rate-limit reset handling. Finish cancellation for remote search, maps and weather and enforce request body bounds before multipart parsing.
3. Replace manually guessed capability, pricing and quality profiles with validated model metadata and offline benchmarking. Keep the current catalog stable until validation. Implement actual structured-output validation and native tool-call loop; flags alone do not implement a feature.
4. Implement semantic, multilingual and multi-intent routing with calibrated confidence; use cheap deterministic paths first and avoid extra model calls for clear requests. Current improvements remain heuristic.
5. Build tool planning and model synthesis over trusted citations/calculations, including compound attachment-plus-research requests; current capability executors largely short-circuit.
6. Add complete-context accounting with provider-specific tokenization, retrieval/page citations, user-controlled memory storage, privacy controls, and measured budget accounting.
7. Benchmark candidate image models on the same prompt set (instruction adherence, typography, visual quality, latency, cost per acceptable image). Add a real image model registry, price/budget policy, generation result persistence, moderation and editing only after the chosen adapter is validated.
8. Run a staging integration suite with real credentials, database and provider endpoints, then synthetic load and fault tests. Redesign UI only after the backend API contracts are stable.

Original upload remains unchanged; old nested backup archives are excluded from the delivery to avoid confusing stale source with the revised project.

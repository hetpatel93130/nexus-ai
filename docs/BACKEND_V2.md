# Nexus Orchestration v2 — operator guide

This branch preserves the existing visual design and merges the earlier foundation work with a shared orchestration pipeline. It does not deploy anything or call paid providers during tests.

## Request flow

Bounded ingress → server identity and durable usage reservation → attachment validation → explicit memory commands → contextual, multilingual intent analysis → optional bounded semantic classifier → deterministic direct capability **or** execution plan → optional native tool proposal → up to two validated tools → untrusted evidence and relevant memory/document context → shared provider/model eligibility → context/output and optional estimated USD cap → adaptive ranking → bounded execution/fallback → structural verification and routing telemetry → NDJSON terminal event → release concurrency lease.

The same prepared request powers streaming and non-streaming. Invalid JSON is buffered and never shown before validation. A visible partial response is not restarted or spliced with another model. Research combines sources and calculator/weather/maps evidence when applicable. Search fallback is explicitly labeled rather than pretending synthesis succeeded.

## What is verified and what is not

- Run `npm ci`, `npm run test:backend`, `npx tsc --noEmit`, `npm run build` on Node 24.
- Database tests use local PGlite (PostgreSQL in WASM) and the exact new migrations and raw SQL, with a narrow Prisma transport adapter. They test counters, rollback, identity rotation, concurrency and recovery probes without touching your live Neon database.
- Mock provider tests exercise shared planning, JSON validation, citation indices, model fallback, partial streams, cost/profile validation, memory command parsing and document context behavior.
- Live latency, model quality, provider pricing, response-schema support and Neon adapter behavior still require staging credentials and controlled benchmarks. The structural citation checker checks reference indices, not claim truth. Semantic/native-function planning is optional and off until a reviewed model is configured. The native planner proposes at most two approved operations; it does not expose arbitrary execution or recursive agent loops.
- The default catalog now contains six economy-tier OpenRouter models. IDs and published text-token rates were checked against provider metadata; routing scores are heuristic priors, not measured Nexus quality scores. See ECONOMY_MODELS.md.
- Current context estimation is conservative and heuristic, not a provider tokenizer. When full-context ranking fails, the last-resort compactor keeps system messages and latest user request and reports omitted messages.
- Transport health is persisted and scoped to gateway and API model, with an atomic half-open recovery claim; if telemetry storage is degraded, routing uses local health state. Paid admission fails closed if the usage store fails.
- Archive preflight, PDF page and excerpt limits are mitigations; full isolated document sandboxing and load testing are still needed against intentionally malicious parser payloads. Never enable image generation without moderation/operational review.

## Database and deployment order

1. Use a staging Neon/Postgres database. Back up production before a future deploy. Apply the three additive migrations using `npx prisma migrate deploy` on staging, then `npx prisma generate`.
2. Configure existing `DATABASE_URL`, `NEXTAUTH_SECRET`, OAuth and provider credentials securely in the deployment environment, never in this public repository. Missing Maps/LLM keys no longer prevent unrelated startup.
3. Verify login, guests, quota 429, provider outage recovery, file parsing, response streaming and cancellations. No real credential access, live migration or deployment occurred while creating this branch.
4. Keep image generation and billing disabled until controlled staging checks of the UI, provider charges and payment lifecycle pass. See NEXUS_PRO.md.
5. Schedule `npm run usage:maintenance` daily to prune expired leases and counters older than seven days. Admission leases expire in five minutes if a worker disappears; explicit completion/cancellation releases them earlier.

## Admission defaults (UTC day; configurable)

These counters reserve **attempted work**, not exact billed tokens or successful answers; failed attempts are not refunded. Lifetime trial entitlements reserve 30 messages and 3 independent images, including existing account successful-message history imported once. Guests get a signed HttpOnly cookie, a trusted network secondary guard and an overall guest pool; see NEXUS_PRO.md for strict shared-network behavior and limitations. No raw IPs or prompts are stored in quota/health tables.

| Variable | Default |
|---|---:|
| NEXUS_ACCOUNT_DAILY_REQUESTS | 100 |
| NEXUS_GUEST_DAILY_REQUESTS | 33 |
| NEXUS_GUEST_POOL_DAILY_REQUESTS | 150 |
| NEXUS_GLOBAL_DAILY_REQUESTS | 1000 |
| NEXUS_ACCOUNT_DAILY_TOKEN_UNITS | 10000000 |
| NEXUS_GUEST_DAILY_TOKEN_UNITS | 4000000 |
| NEXUS_GLOBAL_DAILY_TOKEN_UNITS | 100000000 |
| NEXUS_GUEST_POOL_DAILY_TOKEN_UNITS | 15000000 |
| NEXUS_REQUESTS_PER_MINUTE | 6 |
| NEXUS_NETWORK_DAILY_GUEST_REQUESTS | 33 |
| NEXUS_ACCOUNT_DAILY_IMAGES | 10 |
| NEXUS_GLOBAL_DAILY_IMAGES | 20 |

A maximum of 40 leases globally, 3 concurrently per signed-in account and 1 per guest also applies. Production free access requires a trusted network signal. Vercel uses its overwritten x-forwarded-for header by default; set `NEXUS_TRUSTED_IP_HEADER` only when your trusted reverse proxy overwrites it. Identity rotation is bounded by persistent network/alias grants, guest pool and global quotas, not detected by hardware fingerprinting. Image generation requires an enabled feature and reviewed configuration; free guest and signed-in images share the lifetime allowance. Intent and output budgets cap the number of provider attempts; admission units are conservative estimates, not actual costs.

Set `NEXUS_SHARED_HEALTH=false` only for isolated development. Explicit memory writes are enabled by default for signed-in users (e.g. “remember name: Het”, “show my memories”, “forget name”, “forget all memories”); set `NEXUS_MEMORY_ENABLED=false` to disable retrieval/writes. Ordinary chat never automatically stores profile memories. Credentials are rejected by the explicit extractor.

## Reviewed model catalog

Set `NEXUS_MODEL_CATALOG_JSON` to a JSON array of reviewed, compatible models. Default mode overlays existing IDs, `NEXUS_MODEL_CATALOG_MODE=replace` selects only the manifest. Models with duplicate API endpoints under different IDs are rejected. The schema requires the fields in the following **illustrative format; this is NOT a real model or price**:

```json
[{
  "id": "reviewed-model",
  "name": "Reviewed model",
  "apiModel": "vendor/actual-reviewed-id",
  "provider": "openrouter",
  "metadataSource": "https://vendor.example/model-documentation",
  "verifiedAt": "2027-01-01T00:00:00Z",
  "limits": {"contextWindow": 65536, "maxOutputTokens": 8192},
  "features": {"streaming": true, "vision": false, "json": true, "streamUsage": false, "nativeToolPlanning": false},
  "capabilities": ["chat", "reasoning", "coding", "mathematics", "summarization"],
  "pricing": {"inputPerMillion": 0.0, "outputPerMillion": 0.0},
  "scores": {"reasoning": 75, "coding": 75, "mathematics": 75, "creativity": 75, "vision": 0, "speed": 75, "reliability": 75, "instructionFollowing": 75},
  "benchmarks": {"code": {"score": 0.8, "samples": 20}},
  "enabled": false
}]
```

Replace every illustrative field with measured metadata. Static quality scores are priors, not proof of ranking; observed scores are blended according to sample count. `npm run benchmark:models` is a deliberately small smoke suite that executes paid calls **only** with `NEXUS_RUN_PAID_BENCHMARKS=true`, an approved manifest and credentials; expand to representative multilingual, reasoning, coding and adversarial suites before ranking models. Reports are local and never auto-activate models.

The application defaults to a conservative $0.05 estimated LLM-only request exposure cap; set `NEXUS_MAX_LLM_REQUEST_USD` to override. Unknown-price models are ineligible until configured. It cannot guarantee actual billed spend because tokens/prices/provider-specific overhead are estimates. Actual provider-reported usage is surfaced when available; no fabricated usage or price is shown. `NEXUS_SEMANTIC_ROUTER_MODEL` and `NEXUS_NATIVE_TOOL_PLANNER_MODEL` are optional internal catalog IDs (not arbitrary API IDs). Use a reviewed low-latency model. Extra planning is skipped on clear paths and has a short deadline and a separate estimated cap share.

## Image orchestration

Default off: `NEXUS_IMAGE_GENERATION_ENABLED=false`. Built-in OpenRouter GPT and Gemini image profiles use the existing OpenRouter key; an explicit reviewed `NEXUS_IMAGE_CATALOG_JSON` can replace the defaults and include direct OpenAI profiles. Before enabling, review estimated prices and actual usage, moderation, and the integrated chat UI. See ECONOMY_MODELS.md.

Each profile must provide an actual compatible API ID, `provider: "openai"`, `"openrouter-gpt"` or `"openrouter-gemini"`, HTTPS `metadataSource`, valid `verifiedAt`, measured scores for `photorealism`, `typography`, `creative`, `general` (0–100), and an exact considered price quote matrix `prices` with keys such as `1024x1024:medium`, `1536x1024:high` (USD). Use verified provider quotes; some providers bill variable tokens, so quotes are not actual bills. `NEXUS_MAX_IMAGE_USD` defaults to 0.10 USD quoted per image. The selector keeps the requested quality/size, maximizes expected quality/value within the price cap, generates one image and never silently downgrades a requested high-quality image to a cheaper one. Image editing and automatic provider-price refresh remain out of scope.

Compare candidates with licensed evaluation prompts and identical requested quality, resolution and aspect ratios; score instruction adherence, typography, composition, latency and cost per acceptable delivered image. Select the best model based on measured results, not brand names or guessed prices.

## Remaining release gates

Real staging/database/provider integration, representative quality benchmarks (including Hindi/Gujarati), moderation/abuse review, exact pricing and token-meter reconciliation, isolated file parsing/load/fault tests, and image-result UI wiring. This branch is a tested engineering update, not a claim of worldwide superiority or a production rollout.

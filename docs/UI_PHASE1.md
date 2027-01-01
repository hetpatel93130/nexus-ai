# Nexus Spectrum — Phase 1

Original dark-first visual identity: obsidian, graphite and pearl surfaces, a restrained spectrum of lavender, ocean, mint, champagne, peach and rose. The existing Nexus mark remains. It is not a replica of another assistant.

## Scope
- Public landing, shared desktop/mobile workspace, navigation/history, account/help dialogs, allowance and Pro pages.
- Lightweight composer shell, attachment presentation, focus and press feedback; neutral conversation card surfaces. Deeper answer formatting, tools, rich response interactions and stream optimization are Phase 2.
- The API, orchestrator, auth configuration, subscription, quotas, Prisma schema and migrations are unchanged. Plan values come from the existing entitlement policy.
- Feature availability continues to come from the server. No live payment or model calls are needed to review this change.

## Performance and accessibility
- One responsive workspace tree, not separate simultaneously mounted mobile and desktop experiences.
- Public landing does not mount the auth or chat history providers. Chat and Pro mount auth locally; only Chat mounts the conversation provider.
- Native system type, optimized existing mark, CSS motion with short opacity/transform feedback and a single slow gradient layer. No canvas, WebGL, video background, pointer tracking, animated blur or full-page filter.
- Pause the gradient during active conversation; respect OS reduced motion. Native dialogs, keyboard search, reduced-motion styling, labeled controls, touch targets and native scroll. Composer occupies normal layout space, so it does not overlay the last response.
- Lazy-load the message renderer when a conversation exists. No per-character placeholder animation or tweened textarea height. Existing deeper Markdown and streaming optimization remains Phase 2.

## Verification
- Production compilation and all 75 existing backend regression tests are required before merging.
- Optional visual smoke test: start a local production build on port 3102. With Playwright and Chromium installed, run `node scripts/test-spectrum-ui.cjs`. It intercepts auth, quota and model requests and blocks billing. It tests desktop/mobile, history, controls, simulated answers, counters, Pro and reduced motion; prints a sample of frame intervals at 4x CPU throttle and writes screenshots to /tmp. The local browser runtime in the editing environment lacks its Chromium executable, so this visual smoke test must be run in a functioning browser before release.
- Verify on actual iOS Safari and Android Chrome, including keyboard resizing, focus glow, scroll anchoring, slow-device frame pacing and battery use. Set a 60fps target on representative devices, not a universal guarantee. Capture first and subsequent navigation input latency, and compare with the old production release. Preview first; no production promotion until real-device review.

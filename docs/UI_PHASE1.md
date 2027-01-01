# Nexus Spectrum — Phase 1

Original dark-first visual identity: obsidian, graphite and pearl surfaces, a vivid, moving spectrum of lavender, ocean, mint, champagne, peach and rose. The existing Nexus mark remains. It is not a replica of another assistant.

## Scope
- Public landing, shared desktop/mobile workspace, navigation/history, account/help dialogs, allowance and Pro pages.
- Lightweight composer shell, attachment presentation, focus and press feedback; neutral conversation card surfaces. Deeper answer formatting, tools, rich response interactions and stream optimization are Phase 2.
- The API, orchestrator, auth configuration, subscription, quotas, Prisma schema and migrations are unchanged. Plan values come from the existing entitlement policy.
- Feature availability continues to come from the server. No live payment or model calls are needed to review this change.

## Performance and accessibility
- One responsive workspace tree, not separate simultaneously mounted mobile and desktop experiences.
- Public landing does not mount the auth or chat history providers. Chat and Pro mount auth locally; only Chat mounts the conversation provider.
- Native system type, optimized existing mark, CSS motion with short opacity/transform feedback and two bounded, prepainted colour/particle layers. No canvas, WebGL, video background, pointer tracking, animated blur or full-page filter.
- Pause the particles and gradient during active conversation and when offscreen or hidden; respect OS reduced motion. Native dialogs, keyboard search, reduced-motion styling, labeled controls, touch targets and native scroll. Composer occupies normal layout space, so it does not overlay the last response.
- Lazy-load the message renderer when a conversation exists. No per-character placeholder animation or tweened textarea height. Existing deeper Markdown and streaming optimization remains Phase 2.

## Verification
- Production compilation and all 75 existing backend regression tests are required before merging.
- Optional visual smoke test: start a local production build on port 3102. With Playwright and Chromium installed, run `node scripts/test-spectrum-ui.cjs`. It intercepts auth, quota and model requests and blocks billing. It tests desktop/mobile, history, controls, simulated answers, counters, Pro and reduced motion; prints a sample of frame intervals at 4x CPU throttle and writes screenshots to /tmp. The local browser runtime in the editing environment lacks its Chromium executable, so this visual smoke test must be run in a functioning browser before release.
- Verify on actual iOS Safari and Android Chrome, including keyboard resizing, focus glow, scroll anchoring, slow-device frame pacing and battery use. Set a 60fps target on representative devices, not a universal guarantee. Capture first and subsequent navigation input latency, and compare with the old production release. Preview first; no production promotion until real-device review.

## Chroma revision — January 2027
- Replace the low-contrast, static-looking home wash and hard bottom edge with a visible spectrum wave and original micro-particle ribbon throughout the welcome surface. Composer focus strengthens the colour and blends two static spectrum outlines by opacity.
- The landing is a centered, immersive first impression with a rotating particle halo and four accessible, interactive task examples that prefill a draft (no provider call until Send). The logo and actual model-selection engine remain unchanged.
- Textures are generated offline with `node scripts/generate-spectrum-textures.cjs`; two compressed transparent WebP images are served locally. The visual uses CSS transforms and opacity, stops when the tab is hidden or section leaves view, and respects reduced motion. No animated filters, video, per-particle elements or new animation dependencies.
- Visual smoke test includes prompt handoff without an AI request and reduced-motion particle assertions. Actual frame timing remains a real-device validation item.

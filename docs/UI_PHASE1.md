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
- Native system type, optimized existing mark, CSS motion with short opacity/transform feedback and two bounded, prepainted colour/particle layers. No video background, animated blur or full-page filter. The original CSS-only version was later replaced with bounded live GPU particles (see below).
- Pause the particles and gradient during active conversation and when offscreen or hidden; respect OS reduced motion. Native dialogs, keyboard search, reduced-motion styling, labeled controls, touch targets and native scroll. Composer occupies normal layout space, so it does not overlay the last response.
- Lazy-load the message renderer when a conversation exists. No per-character placeholder animation or tweened textarea height. Existing deeper Markdown and streaming optimization remains Phase 2.

## Verification
- Production compilation and all 75 existing backend regression tests are required before merging.
- Optional visual smoke test: start a local production build on port 3102. With Playwright and Chromium installed, run `node scripts/test-spectrum-ui.cjs`. It intercepts auth, quota and model requests and blocks billing. It tests desktop/mobile, history, controls, simulated answers, counters, Pro and reduced motion; prints a sample of frame intervals at 4x CPU throttle and writes screenshots to /tmp. The local browser runtime in the editing environment lacks its Chromium executable, so this visual smoke test must be run in a functioning browser before release.
- Verify on actual iOS Safari and Android Chrome, including keyboard resizing, focus glow, scroll anchoring, slow-device frame pacing and battery use. Set a 60fps target on representative devices, not a universal guarantee. Capture first and subsequent navigation input latency, and compare with the old production release. Preview first; no production promotion until real-device review.

## Chroma revision — January 2027 (previous iteration)
- Replace the low-contrast, static-looking home wash and hard bottom edge with a visible spectrum wave and original micro-particle ribbon throughout the welcome surface. Composer focus strengthens the colour and blends two static spectrum outlines by opacity.
- The landing is a centered, immersive first impression with a rotating particle halo and four accessible, interactive task examples that prefill a draft (no provider call until Send). The logo and actual model-selection engine remain unchanged.
- The previous iteration used two offline-generated transparent WebP textures, now removed. The visual uses CSS transforms and opacity, stops when the tab is hidden or section leaves view, and respects reduced motion. No animated filters, video, per-particle elements or new animation dependencies.
- Visual smoke test includes prompt handoff without an AI request and reduced-motion particle assertions. Actual frame timing remains a real-device validation item.


## Live Chroma refinement — January 2027
- Replaces both moving WebP textures with live, independently seeded micro-particles. An original vertex/fragment shader calculates the flow and orbit, changes colour and twinkle per point, and antialiases only its rim at native pixel density where possible. No image, video, post-process blur, particle DOM or third-party animation dependency.
- Fine-pointer motion creates a small local ripple; touch and reduced-motion users do not receive pointer effects. The central halo uses the same procedural renderer.
- WebGL requests a low-power context and refuses a major performance caveat; a bounded Canvas2D fallback draws real particles at 30fps if acceleration is unavailable or lost. At most 4,000 tide points, 1,150 halo points, 4.5MP framebuffer, and a 60fps target; sustained dropped frames reduce point count and then frame rate.
- A hidden tab, offscreen visual or active chat stops the drawing loop. Conversation/drawer changes remove the workspace canvas, and navigation releases GPU buffers/context. Reduced motion produces a single static, crisp frame rather than a looping animation.
- Unit tests verify independent particle positions, pixel/point budgets, adaptation and texture-free shaders. The browser smoke test checks running/still canvas states; the native GLES2 shader compilation and distinct-frame render were also verified. Real-device frame pacing still needs verification.

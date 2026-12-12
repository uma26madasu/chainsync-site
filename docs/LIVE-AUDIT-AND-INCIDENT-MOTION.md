# Live audit and incident motion

Both merged PRs 243 and 244 are retained. This branch starts from main 0adb403. No reversion or replacement of pilot conversion, Insights or roadmap content.

## Live audit evidence

Shared Chrome loaded https://www.getchainsync.com/ and /walkthrough on 12 December 2026. At 1180px, the hero text is visibly readable; computed headline is rgb(16,42,67), fonts report loaded, and document width does not exceed viewport width. The architecture Understand control changes its text. The live simulation starts at Detection with scenario context and Previous/Next controls. The audit identified conflicting “real incident” wording alongside the synthetic disclosure; this branch changes it to “illustrative incident”. Screenshot observations exist in the tool trace; no exported screenshot files are claimed.

Browser audit evaluation does not expose performance.getEntriesByType, so browser timing metrics could not be collected. Separate HTTP probes measured response status, payload size and elapsed time, recorded in the PR. They are single samples from this cloud network, not browser loading time or Core Web Vitals. No LCP, CLS, INP, mobile or Lighthouse pass is claimed.

## Implementation

- Shared useIncidentSequence handles seven steps, user-initiated play/pause, stop at closure, offscreen suspension, document-hidden stop, reduced-motion changes, and timer/observer cleanup.
- Existing product walkthrough retains both synthetic scenarios, logs, navigation, documentation and analytics. Play/pause is explicit; manual navigation stops playback. Each phase transition is a visible transform, not an opacity gate. Timing is illustrative, not product performance.
- Lifecycle exposes all seven phases and descriptions, direct phase buttons, play/pause/reset, active/completed states, animated connectors and a closure-to-next-cycle explanation. Manual controls work with reduced motion.
- Architecture preserves source systems, three layer controls, response teams and records. A native expandable full-flow view now exposes all seven incident phases and playback in the diagram. It is explanatory content, not a live system.

No new dependencies. Form delivery, PDFs, routes, metadata, technical content, pilot flow and article links are unchanged.

## Validation and remaining limits

TypeScript and production frontend build pass. Twelve existing tests pass. Existing ESLint configuration still cannot parse TypeScript/JSX; it is not weakened. No post-change rendered browser, keyboard or mobile validation has been performed; the live production audit describes the baseline, not the branch. Before release, check controls with keyboard, reduced motion, visibility changes, mobile layouts, and real browser performance. No merge or deployment.

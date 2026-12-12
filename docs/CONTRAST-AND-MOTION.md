# Contrast and premium motion correction

## Root cause

PR 242 selectively imported the design stylesheet while retaining main's light homepage. The stylesheet assumed every `.cs-home-hero` belonged to PR 240's dark shell. Its white headline and pale description consequently appeared on pale blue. The schematic specified dark backgrounds but no foreground for its core label, allowing dark page text to inherit. The issue was not caused by theme storage or animation opacity.

## Surface contract

Updated the original hero rules to consume explicit `--cs-hero-heading`, `--cs-hero-description` and `--cs-hero-accent` variables. The default light hero pairs navy #102A43, slate #475569 and dark teal #176F76 with the existing pale background. Only a dark-shell hero selects pale text. The schematic explicitly owns a #F8FAFC foreground. No additional final-rule patch overrides the broken headline. Existing primary blue CTAs, logo, typography and content remain.

Static review covered the shared page layout, navigation, cards, forms, dark sections, schematic, footer and technical table styles. Browser-computed all-page contrast is not verified. Seven representative foreground/background pairs meet 4.5:1 in regression tests; that is not a certification of every rendered state.

## Motion

Added route-aware IntersectionObserver enhancement for marketing sections, including lazy-loaded content. Hero headline, description and CTA receive short staggered transforms. Schematic data pulses run twice, with sequential core/output highlighting. Lifecycle phases and cards receive bounded transforms. Reduced-motion users receive no new animation. Offscreen schematic/lifecycle animation pauses. Content remains visible if observers or animations fail. The figure continues to identify its content as illustrative. No dependencies or product capabilities added.

## Validation and limitations

TypeScript, production frontend build, metadata generation and ten existing tests passed. Two new palette/surface regression tests passed. ESLint still fails parsing TypeScript/JSX using the pre-existing configuration. The managed preview relay again timed out on port 4173. Desktop/tablet/mobile rendering, keyboard/browser console, before/after screenshots, Lighthouse and actual LCP/CLS/INP are not verified. No performance target is claimed achieved. Build sizes are in the PR, not runtime metrics.

Pilot forms, routes, API/email integration, walkthrough content, sample PDFs, analytics and SEO content are unchanged. No merge or production deployment. Review visually before release.

Modified: marketing-design.css, App.tsx, HeroArchitecture.tsx. Added: MarketingMotion.tsx, contrast.test.ts, this report.

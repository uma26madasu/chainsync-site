# Selective review of PR 240

Base: latest main ecefcf9, containing merged pilot conversion PR 241. Original PR 240 is unchanged.

Retained: shared typography, light surfaces, cards, tables, form presentation, focus/pressed states and reduced-motion styles; interactive explanatory architecture; mobile menu closes on desktop resize.

Modified: illustration replaces only the existing homepage architecture illustration. Main's hero, section ordering, pilot CTA, walkthrough, sample links, trust content and analytics are preserved. Primary blue CTA rules override PR 240's alternative colors.

Rejected: PR 240's wholesale homepage replacement, dark-header change, navigation label replacement, industry artwork/layout replacement and homepage-specific section rewrites. These overlap the newer conversion journey and are unnecessary for this focused refinement. No form, backend, document, SEO, analytics or route implementation files are changed.

Overlap: homepage and Header were modified by both histories. Manual selection avoids applying those obsolete hunks. Shared CSS is presentation only but still requires visual review.

Validation: type/build/test and lint output recorded in PR. Managed preview failed to open browser port 4173 due to relay timeout. Before/after screenshots, desktop/tablet/mobile rendering and keyboard interaction therefore remain unverified; no screenshots are fabricated. This PR must remain draft pending those checks. Existing EmailJS delivery and portal behavior require staging verification. No production deployment or merge.

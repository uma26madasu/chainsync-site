# Pilot conversion implementation

## Assessment and implementation plan

The current main branch was inspected before edits: React 19, Vite 7, TypeScript, Wouter, Tailwind 4, Framer Motion, Radix components, shared marketing layouts, a synthetic seven-phase walkthrough, industry pages, a local-state incident portal using an external API, and EmailJS browser delivery. Express and a Vercel API handler exist separately. Navigation, schemas, analytics, SEO generation, deployment configuration, existing tests and component inventory were reviewed. No actual product screenshots or runnable FastAPI backend were found in this website repository.

Conversion gaps were pilot visibility, deliverable evidence, measurement methodology, application context and deployment clarity. Plan: use existing routes/components; implement homepage/pilot/resources/application first; validate build and existing tests; then enrich industries, security and engagement tracking. No framework replacement or new JavaScript dependencies.

## Changes

Homepage retains its left-aligned hero and brand, with pilot and walkthrough CTAs. Operational challenge, walkthrough, lifecycle, industries, documentation value, pilot evaluation, sample documents, trust and final application are linked in the journey. Navigation exposes Walkthrough and Pilot Program. Primary buttons use the existing blue palette consistently.

Pilot Program now explains eligibility, required information and infrastructure, seven proposed evaluation stages, comparison criteria, proposed deliverables and commercial progression. Shadow mode is read-only evaluation, not autonomous equipment control or replacement of current procedures. No fixed duration, savings or integration-effort promise.

Three synthetic sample documents have matching web previews and committed downloadable PDFs: impact report, hospital AHU closure pack and abnormal water quality closure pack. Baseline and simulated measurements remain uncollected; savings are not calculated. Closure times are clearly fictional. Evidence placeholders, escalation, corrective actions and pending human approval are explicit. Supporting documentation does not guarantee regulatory compliance.

Walkthrough retains the original simulation and adds illustrative incident overview, stakeholder accountability, mobile on-call summary, supervisor summary and document review explanations. These are synthetic explanatory views, not backend-connected product screens. Industry pages add audience-specific context and links to walkthrough and deliverables. Trust explains local deployment status, AI boundaries, channels, data retention decisions and audit record expectations.

Application adds optional facility scale, preferred timeline and additional information, bounded in the shared schema and included in EmailJS template text. Existing five required fields, no phone requirement, loading/error/success behavior, honeypot and real provider-success handling remain. No private key was introduced. Existing EmailJS browser public identifier is intentionally public, not a server credential. The optional server API remains separately configured; it is not silently substituted for the working browser delivery flow.

## Routes and reusable components

Existing URLs remain. Updated: `/`, `/walkthrough`, `/pilot-program`, `/contact`, `/industries/healthcare-facilities`, `/industries/water-wastewater`, `/security`.

New previews:
- `/pilot-resources/impact-report`
- `/pilot-resources/healthcare-closure`
- `/pilot-resources/water-closure`

PDF URLs: `/samples/impact-report.pdf`, `/samples/healthcare-closure.pdf`, `/samples/water-closure.pdf`.

Reusable additions: `PilotResources`, `PilotViews`, `PilotDocument`, shared document JSON. Existing Layout, Section, CTA, Lifecycle, inquiry form, chatbot, architecture, agents, technology reference and portal are retained. PDF authoring script uses Python ReportLab; PDFs are committed, so production builds need no Python package.

## Analytics

Uses existing Vercel Analytics event interface. Adds homepage pilot click, walkthrough start/completion, pilot page visit, report/closure download clicks and pilot application start. Existing successful submission events remain. Industry engagement is defined as ten seconds on the page while the document is visible when the timer fires; it is not a continuous-attention measure. Download events measure link clicks, not confirmed completed file transfers. Walkthrough completion means reaching its final phase, not a validated operational outcome. Events include pathname and optional allowlisted industry only; no form data.

Enable Web Analytics on the hosting project to receive events. Production event receipt is unverified. Automatic acknowledgement is not supported by the repository's existing configured delivery flow; none is simulated.

## Validation

- TypeScript check passed.
- Production build passed and metadata/sitemap generated for 18 routes.
- Ten tests passed, including PDF signatures/disclosures and optional-field bounds, existing delivery failure paths and chatbot routing.
- PDF text extraction verified all three documents; no visual PDF rendering pass is claimed.
- `git diff --check` passed.
- ESLint was run with the existing config. It fails parsing TypeScript/JSX because no appropriate parser is configured. The unchanged baseline App.tsx produces the same parsing failure. No lint success is claimed and the config was not weakened.
- Browser desktop/tablet/mobile layout, keyboard/assistive technology and actual provider delivery were not verified in this environment. Responsive existing grids and semantic controls are reused. HTTP checks and their results are recorded in the PR if completed.

## Configuration and backend requirements

Existing EmailJS service, recipient template, allowed origins and quota must remain active. Optional fields are included in message/formatted_message, so a template migration is not necessary if either field is displayed. No real email or automatic acknowledgement was sent during testing. Read `docs/CONVERSION-IMPLEMENTATION.md` for existing optional server-side email/Turnstile environment requirements; the public form does not rely on that endpoint. Client-side validation and a honeypot do not constitute server-enforced abuse controls; use provider restrictions and monitor quotas. Server-side validation is present in the optional API through the same extended schema.

Real product screenshots, live incident views, real baseline collection, simulation execution, notifications, document approval and generation from backend incidents require separate backend integration and validation. The sample PDF download is not a product report generator. Product capability statements follow the owner's supplied context; deployment security and actual channel configuration remain environment-specific.

Before release: review PDFs and sample scenarios with operational stakeholders; verify mailbox receipt and allowed origins; exercise all CTAs on mobile and desktop; validate analytics receipt; configure a secure cloud pilot environment with authorized data handling; collect real baseline measurements only after agreement. No production deployment or merge is performed by this task.

## Created and modified files
api/leads.ts
client/src/App.tsx
client/src/components/Header.tsx
client/src/components/LeadForm.tsx
client/src/components/MarketingLayout.tsx
client/src/index.css
client/src/lib/analytics.ts
client/src/lib/sendInquiry.ts
client/src/pages/Home.tsx
client/src/pages/Industry.tsx
client/src/pages/PilotProgram.tsx
client/src/pages/ScenarioWalkthrough.tsx
client/src/pages/Security.tsx
shared/lead.ts
shared/seo.ts
PILOT_CONVERSION_IMPLEMENTATION.md
client/public/samples/healthcare-closure.pdf
client/public/samples/impact-report.pdf
client/public/samples/water-closure.pdf
client/src/components/PilotResources.tsx
client/src/components/PilotViews.tsx
client/src/pages/PilotDocument.tsx
scripts/generate-pilot-pdfs.py
shared/pilot-documents.json
tests/pilot.test.ts

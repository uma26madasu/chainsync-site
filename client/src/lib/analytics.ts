import { track } from "@vercel/analytics";
const events = [
  "homepage_pilot_cta_clicked",
  "walkthrough_started",
  "walkthrough_completed",
  "pilot_program_visited",
  "sample_report_downloaded",
  "closure_pack_downloaded",
  "pilot_application_started",
  "demo_cta_clicked",
  "pilot_cta_clicked",
  "demo_request_submitted",
  "pilot_application_submitted",
  "partnership_inquiry_submitted",
  "industry_page_visited",
  "industry_page_engaged",
  "contact_form_completed",
] as const;
export function trackConversion(
  event: (typeof events)[number],
  industry?: "water" | "healthcare"
) {
  if (import.meta.env.PROD)
    track(event, {
      path: window.location.pathname,
      ...(industry ? { industry } : {}),
    });
}

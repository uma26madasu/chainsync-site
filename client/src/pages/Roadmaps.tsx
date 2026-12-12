import Layout, { Section, CTA } from "@/components/MarketingLayout";
export default function Roadmap() {
  return (
    <Layout
      eyebrow="Roadmap"
      title="Validate the workflow before expanding the scope."
      intro="Our immediate priority is working with founding pilot partners in water utilities and healthcare facilities."
    >
      <Section title="Current evaluation priorities">
        <ul className="cs-list">
          <li>
            Validate one bounded incident workflow with an operational partner.
          </li>
          <li>
            Confirm integration behavior, personnel responsibilities, and
            documentation needs.
          </li>
          <li>
            Assess security, access, data handling, and failure behavior for the
            proposed deployment.
          </li>
          <li>
            Use evaluation findings to decide what needs to improve before
            commercial deployment.
          </li>
        </ul>
      </Section>
      <Section title="Future roadmap workstreams">
        <p>
          Restored planning directions from the earlier roadmap. These are
          proposed workstreams, not delivered features or committed release
          dates. Scope follows pilot evidence and technical assessment.
        </p>
        <div className="cs-grid">
          {[
            [
              "Infrastructure foundation",
              "Strengthen integration boundaries, incident state, documentation and security review. Assess scheduling APIs, workforce availability, resource booking and calendar interoperability.",
            ],
            [
              "Healthcare expansion",
              "Further develop hospital operations, accreditation documentation, infection control coordination, equipment failure response and preventive maintenance workflows. These support facilities operations, not clinical decisions.",
            ],
            [
              "Communications and scheduling",
              "Evaluate delivery tracking, SMS providers, Slack commands and Teams workflows alongside existing channels. Assess meeting summaries, context enrichment and scheduling recommendations with human review.",
            ],
            [
              "Manufacturing expansion",
              "Explore facility safety, equipment health, supply chain disruption, production quality, environmental documentation and operational resilience coordination.",
            ],
            [
              "Energy and finance exploration",
              "Explore grid stability, demand forecasting, fraud/risk events and cross-team crisis coordination. These are future research directions outside the initial water and healthcare pilot focus.",
            ],
            [
              "Analytics and wider integrations",
              "Evaluate operational metrics, custom reports, incident-linked context and ROI measurement based on validated evidence. Broader sector integrations require separate requirements, permissions and assessment.",
            ],
            [
              "Security and compliance readiness",
              "Plan control assessments and evaluate appropriate independent assurance, such as SOC 2 and ISO 27001, when justified. No audit, certification or completion date is claimed. Healthcare privacy and other legal obligations require qualified review, not a promised HIPAA certification.",
            ],
          ].map(([title, body]) => (
            <article className="cs-card" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
              <p className="cs-note">
                Status: proposed; not a release commitment.
              </p>
            </article>
          ))}
        </div>
      </Section>
      <Section title="Future capabilities">
        <p>
          Additional infrastructure industries, broader integrations, and
          expanded coordination workflows remain potential directions. Dates,
          availability, certifications, and operational outcomes are not
          committed.
        </p>
        <CTA pilot />
      </Section>
    </Layout>
  );
}

import { useEffect } from "react";
import Layout, { Section, CTA } from "@/components/MarketingLayout";
import PilotResources from "@/components/PilotResources";
import { trackConversion } from "@/lib/analytics";
export default function Pilot() {
  useEffect(() => trackConversion("pilot_program_visited"), []);
  return (
    <Layout
      eyebrow="Shadow-mode pilot program"
      title="Evaluate coordination without replacing your operations."
      intro="For healthcare facilities and water utilities with an accountable operational sponsor, an agreed incident workflow and authorized access to suitable monitoring events."
    >
      <Section title="What the pilot evaluates">
        <p>
          Evaluate ownership assignment, stakeholder notification,
          acknowledgement and escalation delays, manual coordination effort, and
          documentation preparation. Agree measurement definitions before
          comparing an observed baseline with simulation.
        </p>
        <p>
          Required inputs: a designated pilot lead, approved contact roster, one
          workflow, an event export or synthetic event set, integration access
          approval and evidence-handling requirements. Facility scale,
          source-system capabilities and network restrictions inform scope.
        </p>
      </Section>
      <Section title="The proposed pilot lifecycle">
        <ol className="cs-pilot-steps">
          {[
            [
              "Discovery and facility assessment",
              "Agree the operational problem, sponsor, scope and evaluation criteria.",
            ],
            [
              "Integration and configuration",
              "Assess BMS/SCADA event export, authentication and adapters. Configure authorized read-only access.",
            ],
            [
              "Shadow-mode monitoring and simulation",
              "Observe or replay approved events. Record proposed actions without replacing current procedures or controlling critical equipment.",
            ],
            [
              "Incident response comparison",
              "Separate measured baseline observations from simulated coordination and note failures and limitations.",
            ],
            [
              "Impact report and incident closure pack",
              "Deliver reviewed evidence, coordination records, operational gaps and recommendations.",
            ],
            [
              "Commercial evaluation",
              "Review findings, requirements and commercial terms together.",
            ],
            [
              "Production deployment agreement",
              "Proceed only subject to successful validation and a separate deployment agreement.",
            ],
          ].map(([t, b]) => (
            <li className="cs-card" key={t}>
              <h3>{t}</h3>
              <p>{b}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="What your organization receives">
        <PilotResources />
        <p className="cs-note">
          These are proposed deliverables. Scope, duration, terms and technical
          requirements are agreed individually. No fixed implementation timeline
          or savings is promised.
        </p>
      </Section>
      <Section title="Apply with one operational challenge">
        <CTA pilot />
      </Section>
    </Layout>
  );
}

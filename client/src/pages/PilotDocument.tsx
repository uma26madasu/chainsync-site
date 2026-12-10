import { useParams } from "wouter";
import Layout, { Section, CTA } from "@/components/MarketingLayout";
import documents from "../../../shared/pilot-documents.json";
import { trackConversion } from "@/lib/analytics";
export default function PilotDocument() {
  const { id } = useParams<{ id: string }>();
  const doc = documents.find(d => d.id === id);
  if (!doc)
    return (
      <Layout
        eyebrow="Sample documents"
        title="Sample not found"
        intro="Choose a sample from the pilot program."
      >
        <Section title="Pilot resources">
          <a href="/pilot-program">View the pilot program</a>
        </Section>
      </Layout>
    );
  return (
    <Layout
      eyebrow="Illustrative pilot deliverable"
      title={doc.title}
      intro="Synthetic example for evaluation planning. Not a customer result, live product export, or approved incident record."
    >
      <Section title="Web preview">
        <a
          className="cs-button"
          href={`/samples/${doc.id}.pdf`}
          download
          onClick={() =>
            trackConversion(
              doc.id === "impact-report"
                ? "sample_report_downloaded"
                : "closure_pack_downloaded"
            )
          }
        >
          Download sample PDF
        </a>
        <article className="cs-card mt-6">
          {doc.sections.map(([title, body]) => (
            <section key={title} className="mb-6">
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
        </article>
        <CTA pilot />
      </Section>
    </Layout>
  );
}

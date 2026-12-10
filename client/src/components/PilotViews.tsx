export default function PilotViews() {
  return (
    <section className="container cs-section">
      <h2>Illustrative operational views</h2>
      <p>
        Synthetic workflow examples only. These views are not screenshots, a
        live backend connection, or evidence of deployed product functionality.
      </p>
      <div className="cs-grid">
        {[
          [
            "Incident overview",
            "SAMPLE-H01 | AHU failure | Fictional hospital operational area A | High priority pending supervisor confirmation | Owner: facilities supervisor | Status: investigation.",
          ],
          [
            "Stakeholder accountability",
            "On-call engineer: investigate and acknowledge. Supervisor: approve ownership and escalation. Compliance reviewer: review documentation. Contact information omitted.",
          ],
          [
            "Mobile on-call view",
            "Example summary for a narrow screen: alert source, assigned owner, acknowledgement status and escalation contact. Read-only illustration; no notification is sent from this page.",
          ],
          [
            "Supervisor overview",
            "One synthetic incident under investigation. Primary responder acknowledged; backup acknowledgement outstanding. Supervisor reviews escalation and corrective-action evidence.",
          ],
          [
            "Documentation review",
            "Draft closure pack contains the source event, timeline, acknowledgements and evidence placeholders. Operational and compliance reviewers must approve it before final closure.",
          ],
          [
            "Timeline and escalation",
            "Use the interactive scenario above to follow detection, notification, coordination, state tracking, draft documentation and closure review. All scenario times are fictional, not performance measurements.",
          ],
        ].map(([title, body]) => (
          <article className="cs-card" key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <a className="cs-text-link" href="/pilot-program">
        Review the shadow-mode pilot and sample deliverables
      </a>
    </section>
  );
}

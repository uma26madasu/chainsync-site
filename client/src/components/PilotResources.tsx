import { Link } from "wouter";
export default function PilotResources() {
  return (
    <div className="cs-grid three">
      {[
        [
          "impact-report",
          "Incident Response Impact Report",
          "A framework for comparing observed baseline and simulated coordination.",
        ],
        [
          "healthcare-closure",
          "Healthcare closure pack",
          "A fictional 2 AM air handling incident, with evidence and approval records.",
        ],
        [
          "water-closure",
          "Water utility closure pack",
          "A fictional abnormal water quality event, with escalation and documentation.",
        ],
      ].map(([id, title, text]) => (
        <article className="cs-card" key={id}>
          <h3>{title}</h3>
          <p>{text}</p>
          <Link className="cs-text-link" href={`/pilot-resources/${id}`}>
            Preview and download sample
          </Link>
        </article>
      ))}
    </div>
  );
}

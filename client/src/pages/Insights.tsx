import Layout, { Section, CTA } from "@/components/MarketingLayout";
import { articles } from "@/lib/articles";
export default function Insights() {
  return (
    <Layout
      eyebrow="Insights"
      title="Building ChainSync, in the founder’s words."
      intro="Read Uma Madasu’s articles on infrastructure coordination, integration architecture, specialized agents and scheduling."
    >
      <Section title="Articles on Medium">
        <p className="cs-note">
          Articles reflect the product and thinking at publication. Historical
          titles, including references to agent counts or launch status, are not
          statements of current deployment readiness. Current capabilities and
          pilot scope are described on this website.
        </p>
        <div className="cs-grid">
          {articles.map(article => (
            <article className="cs-card" key={article.url}>
              <p className="cs-eyebrow">Uma Madasu · Medium</p>
              <h2 style={{ fontSize: "1.3rem", lineHeight: 1.5 }}>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  {article.title}
                </a>
              </h2>
              <a
                className="cs-text-link"
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read ${article.title} on Medium (opens in a new tab)`}
              >
                Read on Medium
              </a>
            </article>
          ))}
        </div>
      </Section>
      <Section title="Discuss your incident coordination workflow">
        <CTA pilot />
      </Section>
    </Layout>
  );
}

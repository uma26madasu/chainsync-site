import Layout, { Section, CTA } from "@/components/MarketingLayout";
import { articles } from "@/lib/articles";
import "./insights.css";
const topics = [
  "Architecture & integration",
  "Utility operations",
  "Architecture & integration",
  "Specialized agents",
  "Utility operations",
  "Architecture & integration",
  "Specialized agents",
  "Scheduling",
  "Operational coordination",
  "Specialized agents",
  "Building ChainSync",
];
const focus = [
  "Environmental response platform foundations",
  "Connecting utility systems and response workflows",
  "Enterprise integration and Python/AI technology choices",
  "Specialized intelligence and generic automation",
  "Integration gaps in water utility operations",
  "Incident response and integration dependencies",
  "Infrastructure for specialized intelligence",
  "Calendar fragmentation and scheduling",
  "People, ownership and facility coordination",
  "The scope of the 17-agent approach",
  "Product scope and implementation choices",
];
const featuredIndex = 8;
export default function Insights() {
  const featured = articles[featuredIndex];
  return (
    <Layout
      eyebrow="Insights / The founder’s journal"
      title="Ideas behind the infrastructure."
      intro="Perspectives from Uma Madasu, founder of ChainSync. Writing about the systems, decisions and people behind incident coordination."
    >
      <div className="cs-journal">
        <section
          className="container cs-journal-feature"
          aria-labelledby="featured-title"
        >
          <div className="cs-journal-feature-copy">
            <p className="cs-eyebrow">
              Featured perspective · {topics[featuredIndex]}
            </p>
            <h2 id="featured-title">
              <a href={featured.url} target="_blank" rel="noopener noreferrer">
                {featured.title}
                <span className="sr-only"> (opens on Medium in a new tab)</span>
              </a>
            </h2>
            <p>
              A founder’s perspective, published on Medium as part of the
              ChainSync writing collection.
            </p>
            <a
              className="cs-button"
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the featured article
              <span className="sr-only"> on Medium (opens in a new tab)</span>
            </a>
          </div>
          <aside
            className="cs-journal-feature-aside"
            aria-label="Collection themes"
          >
            <p className="cs-eyebrow">Field notes on coordination</p>
            <p className="cs-journal-motif">
              People.
              <br />
              Ownership.
              <br />
              Response.
            </p>
            <span>Engineering context meets operational responsibility.</span>
          </aside>
        </section>
        <Section title="Explore the journal">
          <div className="cs-journal-intro">
            <p>
              Architecture decisions, coordination challenges and lessons from
              building ChainSync. All articles open on Medium in a new tab.
            </p>
            <span>{articles.length} articles in the collection</span>
          </div>
          <div className="cs-journal-grid">
            {articles.map((article, i) =>
              i === featuredIndex ? null : (
                <article className="cs-journal-entry" key={article.url}>
                  <p className="cs-eyebrow">{topics[i]}</p>
                  <h3>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {article.title}
                      <span className="sr-only">
                        {" "}
                        (opens on Medium in a new tab)
                      </span>
                    </a>
                  </h3>
                  <p className="cs-journal-focus">
                    <span>Reading focus</span>
                    {focus[i]}
                  </p>
                  <span className="cs-journal-source">Essay · Medium</span>
                </article>
              )
            )}
          </div>
          <p className="cs-note cs-journal-context">
            Reading-focus labels describe topics indicated by the supplied
            titles, not verified article summaries. Articles reflect their
            publication context; historical agent counts and launch references
            are not current deployment claims. See Platform and Pilot Program
            for current scope.
          </p>
        </Section>
        <Section title="Put the ideas in operational context">
          <p>
            Explore the incident walkthrough or discuss a bounded shadow-mode
            pilot for your organization.
          </p>
          <a className="cs-text-link" href="/walkthrough">
            Explore the product walkthrough
          </a>
          <CTA pilot />
        </Section>
      </div>
    </Layout>
  );
}

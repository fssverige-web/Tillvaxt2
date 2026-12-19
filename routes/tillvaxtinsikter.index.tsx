import { createFileRoute, Link } from "@tanstack/react-router";
import { SitePage } from "@/components/SitePage";
import { INSIGHTS } from "@/lib/insights";

const TITLE = "Tillväxtinsikter – Tillväxtcentrum";
const DESCRIPTION = "Guider och konkreta råd om stöd, bidrag och finansiering för företag.";

export const Route = createFileRoute("/tillvaxtinsikter/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: "/site/tc.css" },
      { rel: "stylesheet", href: "/site/extras.css" },
    ],
  }),
  component: TillvaxtinsikterIndex,
});

function TillvaxtinsikterIndex() {
  return (
    <SitePage html="">
      <section className="ti-page">
        <div className="container">
          <h1>Tillväxtinsikter</h1>
          <p className="ti-page__lead">Kunskap som tar ditt företag framåt. Guider och konkreta råd om stöd, bidrag och finansiering.</p>
          <ul className="ti-cards">
            {INSIGHTS.map((a) => (
              <li key={a.slug} className="ti-card">
                <Link to="/tillvaxtinsikter/$slug" params={{ slug: a.slug }} className="ti-card__link">
                  <img src={a.image} alt={a.imageAlt} width={1536} height={1024} loading="lazy" />
                  <div className="ti-card__body">
                    <span className="ti-card__tag">{a.category}</span>
                    <h2>{a.title}</h2>
                    <p>{a.excerpt}</p>
                    <span className="ti-card__more">{a.readTime} · Läs mer</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SitePage>
  );
}

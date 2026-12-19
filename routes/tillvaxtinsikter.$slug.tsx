import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SitePage } from "@/components/SitePage";
import { getInsight } from "@/lib/insights";

export const Route = createFileRoute("/tillvaxtinsikter/$slug")({
  loader: ({ params }) => {
    const article = getInsight(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Tillväxtinsikter"} – Tillväxtcentrum` },
      { name: "description", content: loaderData?.excerpt ?? "" },
      { property: "og:title", content: loaderData?.title ?? "Tillväxtinsikter" },
      { property: "og:description", content: loaderData?.excerpt ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: "/site/tc.css" },
      { rel: "stylesheet", href: "/site/extras.css" },
    ],
  }),
  notFoundComponent: () => (
    <SitePage html="">
      <section className="ti-page">
        <div className="container">
          <h1>Artikeln hittades inte</h1>
          <p>
            <Link to="/tillvaxtinsikter">Tillbaka till Tillväxtinsikter</Link>
          </p>
        </div>
      </section>
    </SitePage>
  ),
  component: Article,
});

function Article() {
  const a = Route.useLoaderData();
  return (
    <SitePage html="">
      <article className="ti-article">
        <div className="container">
          <Link to="/tillvaxtinsikter" className="ti-article__back">← Alla insikter</Link>
          <span className="ti-card__tag">{a.category}</span>
          <h1>{a.title}</h1>
          <p className="ti-article__lead">{a.excerpt}</p>
          <p className="ti-article__meta">{a.readTime} · Uppdaterad {a.updated} · Källor kontrollerade {a.updated}</p>
          <img className="ti-article__image" src={a.image} alt={a.imageAlt} width={1536} height={1024} />
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.list && (s.ordered ? (
                <ol>{s.list.map((li) => <li key={li}>{li}</li>)}</ol>
              ) : (
                <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>
              ))}
            </section>
          ))}
          <blockquote>{a.note}</blockquote>
          <section>
            <h2>Officiella källor</h2>
            <p>Generella råd och faktiska stödvillkor är olika saker. Kontrollera senaste villkoren hos myndigheten innan du agerar.</p>
            <ul>{a.sources.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>
        </div>
      </article>
    </SitePage>
  );
}

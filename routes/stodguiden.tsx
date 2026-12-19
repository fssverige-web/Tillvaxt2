import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "@/components/SitePage";
import { SupportOverview } from "@/components/SupportOverview";

const TITLE = "Stödguiden – Tillväxtcentrum";
const DESCRIPTION = "Ett urval av vanliga svenska stöd för företag, sammanfattat av Tillväxtcentrum.";

export const Route = createFileRoute("/stodguiden")({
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
  component: Stodguiden,
});

const INSIGHTS = [
  ["Inget stöd kan garanteras", "Varje ansökan bedöms individuellt av ansvarig myndighet."],
  ["Handläggningstider varierar", "Tiden till beslut beror på stödform och myndighet."],
  ["Varje stöd har egna villkor", "Krav på till exempel storlek, ekonomi och projektets syfte skiljer sig åt."],
  ["Rätt tidpunkt kan vara avgörande", "Vissa stöd måste sökas innan investeringen påbörjas."],
] as const;

function Stodguiden() {
  return (
    <SitePage html="">
      <section className="eligibility-section" id="kontrollera" aria-labelledby="eligibility-title">
        <div className="eligibility-intro">
          <h1 id="eligibility-title">Stödguiden</h1>
          <p>Det finns ett 20-tal statliga stöd och bidrag för företag. Nedan visas ett urval. För information om samtliga stöd kan företag kontakta oss.</p>
        </div>
        <SupportOverview />
      </section>
      <section className="sg-insights" aria-labelledby="sg-insights-title">
        <h2 id="sg-insights-title">Insikter om företagsstöd</h2>
        <p className="sg-insights__lead">Bra att veta innan ni söker.</p>
        <ul className="sg-insights__grid">
          {INSIGHTS.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <p className="sg-insights__note">
          Beslutet fattas alltid av ansvarig myndighet. Tillväxtcentrum tar inte ansvar för myndighetens beslut.
        </p>
      </section>
    </SitePage>
  );
}

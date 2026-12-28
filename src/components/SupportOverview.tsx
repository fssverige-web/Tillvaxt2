import { useState } from "react";

type Support = {
  id: string;
  name: string;
  paragraphs: string[];
  link?: { href: string; label: string };
};

const EU_SUPPORTS: Support[] = [
  {
    id: "cascade-funding",
    name: "Cascade Funding",
    paragraphs: [
      "EU-finansierade projekt vidarefördelar mindre bidrag till företag genom egna öppna utlysningar. Det är ett sätt för småföretag att få tillgång till EU-medel med en enklare ansökan.",
    ],
  },
  {
    id: "eu-sme-fund",
    name: "EU SME Fund",
    paragraphs: [
      "SME Fund ger småföretag delvis ersättning för kostnader för att skydda sina immateriella rättigheter.",
    ],
  },
  {
    id: "eurostars",
    name: "Eurostars",
    paragraphs: [
      "Stödjer internationella forsknings- och utvecklingsprojekt som leds av innovativa små och medelstora företag med kommersiell potential.",
    ],
  },
  {
    id: "horizon-europe-eic",
    name: "Horizon Europe och EIC Accelerator",
    paragraphs: [
      "EIC Accelerator inom Horizon Europe stöttar startups och småföretag med banbrytande innovationer och hög tillväxtpotential.",
    ],
  },
];

const SWEDISH_SUPPORTS: Support[] = [
  {
    id: "digitaliseringsstod",
    name: "Digitaliseringsstöd",
    paragraphs: [
      "Digitaliseringsstödet riktar sig till små och medelstora företag som vill utveckla och effektivisera sin verksamhet genom digitalisering och ny teknik. Stödet kan exempelvis användas för AI-lösningar, automatisering, digitala arbetssätt och förbättrade system. Det kan även finansiera externa konsultinsatser.",
      "Tillväxt Nord hjälper er att analysera era möjligheter att ansöka om stödet och identifiera stödberättigade insatser.",
    ],
  },
  {
    id: "regionalt-investeringsstod",
    name: "Regionalt investeringsstöd",
    paragraphs: [
      "Stödet stimulerar investeringar och tillväxt i företag inom särskilt utpekade geografiska stödområden. Det kan exempelvis användas till maskiner, produktionsutrustning, byggnader och inventarier. Stödnivån varierar beroende på företagets storlek och var investeringen genomförs.",
      "Tillväxt Nord hjälper er att analysera era möjligheter och bedöma om planerade investeringar uppfyller kraven.",
    ],
    link: {
      href: "/verktyg",
      label: "Kontrollera om ditt företag har rätt till regionalt investeringsstöd",
    },
  },
  {
    id: "tillvaxtstod",
    name: "Tillväxtstöd",
    paragraphs: [
      "Tillväxtstöd omfattar finansieringsmöjligheter för företag som vill utveckla verksamheten och stärka sin konkurrenskraft. Det kan avse affärsutveckling, produktutveckling, innovation, marknadsutveckling och internationalisering.",
      "Tillväxt Nord analyserar relevanta stöd utifrån företagets utvecklingsplaner.",
    ],
  },
  {
    id: "jordbruksstod",
    name: "Jordbruksstöd",
    paragraphs: [
      "Jordbruksstöd riktar sig till företag inom jordbruk, trädgårdsnäring och livsmedelsproduktion. Stöden kan exempelvis användas för maskiner, produktionsanläggningar, växthus, djurstallar, förädling och miljö- och klimatanpassade åtgärder.",
      "Tillväxt Nord hjälper er att analysera vilka investeringar som kan vara aktuella.",
    ],
  },
  {
    id: "stod-for-kommersiell-service",
    name: "Stöd för kommersiell service",
    paragraphs: [
      "Stöd till kommersiell service är ett offentligt stöd som syftar till att säkerställa tillgången till grundläggande kommersiell service i områden där marknadsförutsättningarna är begränsade. Stödet ska bidra till att människor även i landsbygder och glesbefolkade områden har tillgång till viktiga servicefunktioner.",
    ],
  },
  {
    id: "energieffektiviseringsstod",
    name: "Energieffektiviseringsstöd",
    paragraphs: [
      "Stödet riktar sig till företag som vill minska energianvändningen och sänka energikostnaderna. Det kan exempelvis användas för energieffektiv produktionsutrustning, modernisering av processer och tillvaratagande av spillvärme.",
      "Tillväxt Nord hjälper er att identifiera vilka investeringar som kan finansieras.",
    ],
  },
];

export function SupportOverview() {
  const [selectedId, setSelectedId] = useState("");
  const selected = [...SWEDISH_SUPPORTS, ...EU_SUPPORTS].find((s) => s.id === selectedId);

  return (
    <div className="support-overview">
      <div className="support-selector__step">
        <p className="support-selector__step-label">Välj stöd i listan</p>
        <select
          className="sg-select"
          value={selectedId}
          aria-label="Välj stöd"
          onChange={(e) => setSelectedId(e.target.value)}
        >
          <option value="">Välj stöd…</option>
          <optgroup label="Svenska stöd">
            {SWEDISH_SUPPORTS.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </optgroup>
          <optgroup label="EU-stöd">
            {EU_SUPPORTS.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </optgroup>
        </select>
      </div>
      {selected && (
        <article className="so-card" aria-live="polite">
          <h4>{selected.name}</h4>
          {selected.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {selected.link && (
            <a className="so-card__link" href={selected.link.href}>
              {selected.link.label} →
            </a>
          )}
        </article>
      )}
      <aside className="so-notice" aria-labelledby="so-notice-title">
        <h3 id="so-notice-title">Detta är ett urval av vanliga stöd</h3>
        <p>Det finns fler stöd och bidragsmöjligheter än de som visas här. Villkor och ansökningsperioder kan variera.</p>
        <p>
          Vill du veta mer om samtliga stöd eller vilka möjligheter som finns för just ditt företag? Kontakta oss på Tillväxt Nord så hjälper vi dig att hitta rätt.
        </p>
        <a className="button button--mint" href="/kontakt?fraga=kontroll">Kontakta oss</a>
      </aside>
    </div>
  );
}

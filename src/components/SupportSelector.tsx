import { useState } from "react";
import programsData from "@/lib/programs.json";
import type { SupportProgram } from "@/lib/site.functions";

type ProgramWithIntro = SupportProgram & { intro?: string[]; sections?: SupportProgram["detailSections"] };

const programs = programsData as unknown as ProgramWithIntro[];
const REGIONS = ["Svenska stöd", "EU-stöd"] as const;

function statusClass(status?: string) {
  const s = status?.toLowerCase() ?? "";
  if (s.includes("stängd") || s.includes("avslutad")) return "vn-program__status vn-program__status--ended";
  if (s.includes("tillfällig")) return "vn-program__status vn-program__status--temporary";
  if (s.includes("kommande") || s.includes("öppnar")) return "vn-program__status vn-program__status--upcoming";
  if (s.includes("varierar") || s.includes("löpande")) return "vn-program__status vn-program__status--varies";
  return "vn-program__status";
}

export function ProgramDetail({ p }: { p: ProgramWithIntro }) {
  const lead = p.description ?? p.intro?.[0];
  const facts: [string, string | undefined][] = [
    ["Syfte", p.purpose],
    ["Vem kan söka", p.target],
    ["Branscher", p.sectors],
    ["Kostnader som kan ingå", p.costs],
    ["Belopp", p.amount],
    ["Medfinansiering", p.coFunding],
    ["Period", p.period],
    ["Myndighet", p.authority],
  ];
  const sections = p.detailSections ?? p.sections ?? [];
  const contactHref = `/kontakt?stod=${encodeURIComponent(p.name)}`;

  return (
    <article className="vn-program" aria-labelledby={`program-${p.id}`}>
      <div className="vn-program__top">
        <span className="vn-program__tag">{p.region}</span>
        {p.fundingType ? <span className="vn-program__tag vn-program__tag--soft">{p.fundingType}</span> : null}
        {p.applicationStatus ? <span className={statusClass(p.applicationStatus)}>{p.applicationStatus}</span> : null}
      </div>
      <h3 id={`program-${p.id}`}>{p.name}</h3>
      {lead ? <p className="vn-program__lead">{lead}</p> : null}
      {p.intro?.slice(1).map((paragraph) => <p key={paragraph} className="vn-program__lead">{paragraph}</p>)}
      {p.themes?.length ? (
        <ul className="vn-program__themes">{p.themes.map((t) => <li key={t}>{t}</li>)}</ul>
      ) : null}
      {facts.some(([, v]) => v) ? (
        <dl className="vn-program__grid">
          {facts.filter(([, v]) => v).map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      ) : null}
      {p.basicRequirements?.length ? (
        <div className="vn-program__req vn-program__req--key">
          <h4>Grundkrav</h4>
          <ul>{p.basicRequirements.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      ) : null}
      {sections.map((section) => (
        <details key={section.title} className="vn-program__more">
          <summary>{section.title}</summary>
          {section.paragraphs?.map((t) => <p key={t}>{t}</p>)}
          {section.items?.length ? <ul>{section.items.map((t) => <li key={t}>{t}</li>)}</ul> : null}
          {section.note ? <p className="vn-program__note">{section.note}</p> : null}
        </details>
      ))}
      {p.applicationStatusNote ? <p className="vn-program__note">{p.applicationStatusNote}</p> : null}
      <div className="vn-program__actions">
        <a className="button button--primary" href={contactHref}>Få hjälp med ansökan</a>
        <a className="button button--secondary" href={`${contactHref}&fraga=kontroll`}>Kontrollera om ni kan söka</a>
        {p.href ? <a className="button button--ghost" href={p.href} target="_blank" rel="noopener noreferrer">Läs hos myndigheten</a> : null}
      </div>
      {p.lastChecked ? <p className="vn-program__note">Senast kontrollerad: {p.lastChecked}</p> : null}
    </article>
  );
}

export function SupportSelector() {
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("Svenska stöd");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const list = programs.filter((p) => p.region === region);
  const selected = list.find((p) => p.id === selectedId) ?? null;

  return (
    <div className="support-selector">
      <p className="support-selector__hint">Stödguiden visar de stöd som Tillväxt Nord hanterar.</p>
      <p className="support-selector__step-label">1. Välj typ av stöd</p>
      <div className="support-selector__regions" role="group" aria-label="Typ av stöd">
        {REGIONS.map((r) => (
          <button
            key={r}
            type="button"
            className="support-selector__region"
            aria-pressed={r === region}
            onClick={() => { setRegion(r); setSelectedId(null); }}
          >
            <span className="support-selector__region-copy">{r}</span>
          </button>
        ))}
      </div>
      <p className="support-selector__step-label">2. Välj stöd</p>
      <ul className="so-grid">
        {list.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              className="support-selector__program-choice"
              aria-pressed={p.id === selectedId}
              onClick={() => setSelectedId(p.id)}
            >
              {p.name}
            </button>
          </li>
        ))}
      </ul>
      {selected ? <ProgramDetail p={selected} /> : null}
    </div>
  );
}

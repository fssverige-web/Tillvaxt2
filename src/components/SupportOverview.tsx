import programsData from "@/lib/programs.json";
import type { SupportProgram } from "@/lib/site.functions";

type ProgramWithIntro = SupportProgram & { intro?: string[] };

const programs = programsData as unknown as ProgramWithIntro[];
const GROUPS = [
  { region: "Svenska stöd", mark: "SE" },
  { region: "EU-stöd", mark: "EU" },
] as const;

export function SupportOverview() {
  return (
    <div className="so">
      {GROUPS.map(({ region, mark }) => {
        const list = programs.filter((p) => p.region === region);
        if (!list.length) return null;
        const titleId = `so-${mark.toLowerCase()}`;
        return (
          <section key={region} className="so-group" aria-labelledby={titleId}>
            <h2 id={titleId} className="so-group__title">
              <span className="so-group__mark" aria-hidden="true">{mark}</span>
              {region}
            </h2>
            <ul className="so-grid">
              {list.map((p) => (
                <li key={p.id} className="so-card">
                  <a className="so-card__link" href={`/stod/${p.id}`}>
                    <strong>{p.name}</strong>
                    {p.fundingType ? <span>{p.fundingType}</span> : null}
                    {p.description ?? p.intro?.[0] ? <p>{p.description ?? p.intro?.[0]}</p> : null}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <p className="so-notice">
        Ansvarig myndighet beslutar alltid om stödet. Tillväxt Nord hjälper företaget att hitta och söka rätt stöd.
      </p>
    </div>
  );
}

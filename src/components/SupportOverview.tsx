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
      {GROUPS.map(({ region, mark }, index) => {
        const list = programs.filter((p) => p.region === region);
        if (!list.length) return null;
        return (
          <details key={region} className="so-dropdown" open={index === 0}>
            <summary className="so-dropdown__trigger">
              <span className="so-group__mark" aria-hidden="true">{mark}</span>
              <span className="so-dropdown__label">
                {region}
                <small>{list.length} stöd</small>
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <ul className="so-dropdown__menu">
              {list.map((p) => (
                <li key={p.id}>
                  <a href={`/stod/${p.id}`}>
                    <strong>{p.name}</strong>
                    {p.fundingType ? <span>{p.fundingType}</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
      <p className="so-notice">
        Ansvarig myndighet beslutar alltid om stödet. Tillväxt Nord hjälper företaget att hitta och söka rätt stöd.
      </p>
    </div>
  );
}

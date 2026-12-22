import { useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import kommuner from "@/lib/rio/kommuner.json";
import { DESO_EXCEPTION_KOMMUNER } from "@/lib/rio/rules";
import {
  EMPTY_ANSWERS,
  INVESTMENT_TYPES,
  calculate,
  fmt,
  normalizeKommun,
  sizeLabel,
  type Answers,
  type InvestmentType,
  type Result,
  type Tri,
} from "@/lib/rio/engine";
import { explainCalculation } from "@/lib/rio/ai.functions";
import { useLanguage } from "@/components/LanguageProvider";

const KNOWN = kommuner as string[];

function toNumber(value: string): number | null {
  const n = Number(value.replace(/\s/g, "").replace(",", "."));
  return value.trim() === "" || Number.isNaN(n) ? null : n;
}

function NumberField({ id, label, unit, value, onChange, help }: {
  id: string; label: string; unit: string; value: number | null; onChange: (v: number | null) => void; help?: string;
}) {
  return (
    <div className="rio-field">
      <label className="rio-field__label" htmlFor={id}>{label}</label>
      <div className="rio-num">
        <input id={id} inputMode="decimal" value={value ?? ""} onChange={(e) => onChange(toNumber(e.target.value))} />
        <span>{unit}</span>
      </div>
      {help ? <span className="rio-field__help">{help}</span> : null}
    </div>
  );
}

function TriField({ label, value, onChange }: { label: string; value: Tri; onChange: (v: Tri) => void }) {
  const options: [Tri, string][] = [["yes", "Ja"], ["no", "Nej"], ["unknown", "Vet ej"]];
  return (
    <div className="rio-field" role="group" aria-label={label}>
      <span className="rio-field__label">{label}</span>
      <div className="rio-tri">
        {options.map(([v, text]) => (
          <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}>{text}</button>
        ))}
      </div>
    </div>
  );
}

function factsFor(a: Answers, r: Result) {
  return JSON.stringify({ svar: a, resultat: r }, null, 1).slice(0, 12000);
}

export function RioCalculator() {
  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [showResult, setShowResult] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [explaining, setExplaining] = useState(false);
  const explain = useServerFn(explainCalculation);
  const { language } = useLanguage();

  const set = <K extends keyof Answers>(key: K, value: Answers[K]) => setAnswers((prev) => ({ ...prev, [key]: value }));
  const result = useMemo(() => calculate(answers, KNOWN), [answers]);
  const needsCentralOrt = DESO_EXCEPTION_KOMMUNER.includes(normalizeKommun(answers.kommun));

  const toggleType = (type: InvestmentType) =>
    set("types", answers.types.includes(type) ? answers.types.filter((t) => t !== type) : [...answers.types, type]);

  const askAi = async () => {
    setExplaining(true);
    try {
      const res = await explain({ data: { facts: factsFor(answers, result), language } });
      setExplanation(res.text);
    } catch {
      setExplanation("Förklaringen kunde inte tas fram just nu. Försök igen senare.");
    } finally {
      setExplaining(false);
    }
  };

  return (
    <section className="rio" aria-labelledby="rio-title">
      <div className="container">
        <div className="rio-head">
          <span className="eyebrow">VERKTYG</span>
          <h1 id="rio-title">Beräkna regionalt investeringsstöd</h1>
          <p>Fyll i uppgifterna nedan för en preliminär bedömning av hur mycket ert företag kan få i investeringsstöd. Ansvarig myndighet fattar alltid det slutliga beslutet.</p>
        </div>

        <form className="rio-card" onSubmit={(e) => { e.preventDefault(); setShowResult(true); setExplanation(null); }}>
          <h2>Var ska investeringen göras?</h2>
          <div className="rio-grid">
            <div className="rio-field">
              <label className="rio-field__label" htmlFor="rio-kommun">Kommun</label>
              <input id="rio-kommun" list="rio-kommuner" autoComplete="off" value={answers.kommun} onChange={(e) => set("kommun", e.target.value)} />
              <datalist id="rio-kommuner">{KNOWN.map((k) => <option key={k} value={k} />)}</datalist>
            </div>
            <div className="rio-field">
              <label className="rio-field__label" htmlFor="rio-address">Investeringsadress</label>
              <input id="rio-address" autoComplete="street-address" value={answers.address} onChange={(e) => set("address", e.target.value)} />
            </div>
          </div>
          {needsCentralOrt ? (
            <TriField label="Ligger investeringen i kommunens centralort?" value={answers.inCentralOrt} onChange={(v) => set("inCentralOrt", v)} />
          ) : null}

          <h2>Företagets storlek</h2>
          <div className="rio-grid">
            <NumberField id="rio-staff" label="Antal anställda" unit="st" value={answers.staff} onChange={(v) => set("staff", v)} />
            <NumberField id="rio-turnover" label="Omsättning" unit="Mkr" value={answers.turnoverMsek} onChange={(v) => set("turnoverMsek", v)} />
            <NumberField id="rio-balance" label="Balansomslutning totalt" unit="Mkr" value={answers.balanceMsek} onChange={(v) => set("balanceMsek", v)} />
          </div>
          <TriField label="Ingår företaget i en koncern?" value={answers.inGroup} onChange={(v) => set("inGroup", v)} />
          {answers.inGroup === "yes" ? (
            <div className="rio-grid">
              <NumberField id="rio-gstaff" label="Anställda i koncernen" unit="st" value={answers.groupStaff} onChange={(v) => set("groupStaff", v)} />
              <NumberField id="rio-gturnover" label="Koncernens omsättning" unit="Mkr" value={answers.groupTurnoverMsek} onChange={(v) => set("groupTurnoverMsek", v)} />
              <NumberField id="rio-gbalance" label="Koncernens balansomslutning" unit="Mkr" value={answers.groupBalanceMsek} onChange={(v) => set("groupBalanceMsek", v)} />
            </div>
          ) : null}

          <h2>Investeringen</h2>
          <div className="rio-types" role="group" aria-label="Typ av investering">
            {INVESTMENT_TYPES.map((t) => (
              <label key={t.id} className="rio-type">
                <input type="checkbox" checked={answers.types.includes(t.id)} onChange={() => toggleType(t.id)} />
                {t.label}
              </label>
            ))}
          </div>
          {answers.types.length ? (
            <div className="rio-grid">
              {answers.types.map((type) => (
                <NumberField
                  key={type}
                  id={`rio-cost-${type}`}
                  label={INVESTMENT_TYPES.find((t) => t.id === type)?.label ?? type}
                  unit="kr"
                  help="Belopp exkl. moms"
                  value={answers.costs[type] ?? null}
                  onChange={(v) => set("costs", { ...answers.costs, [type]: v })}
                />
              ))}
            </div>
          ) : null}
          <TriField label="Har investeringen redan påbörjats?" value={answers.started} onChange={(v) => set("started", v)} />
          <TriField label="Finns bindande beställningar?" value={answers.bindingOrders} onChange={(v) => set("bindingOrders", v)} />

          <div className="rio-nav">
            <button className="button button--primary" type="submit">Visa resultat</button>
          </div>
        </form>

        {showResult ? (
          <div className="rio-card rio-result" role="status" aria-live="polite">
            <div className={result.status === "blocked" ? "rio-hero rio-hero--blocked" : "rio-hero"}>
              <span className="rio-sub">Preliminärt stöd</span>
              <strong>{result.aid != null ? fmt(result.aid) : "Kan inte beräknas ännu"}</strong>
              {result.rate != null ? <span className="rio-sub">Stödnivå {Math.round(result.rate * 100)} %</span> : null}
            </div>
            <dl className="rio-facts">
              <div><dt>Företagsstorlek</dt><dd>{result.size.size ? sizeLabel(result.size.size) : "Saknas"}</dd></div>
              <div><dt>Investering totalt</dt><dd>{fmt(result.totalInvestment)}</dd></div>
              <div><dt>Stödberättigande kostnader</dt><dd>{fmt(result.eligibleCosts)}</dd></div>
            </dl>
            <div className="rio-lists">
              {result.obstacles.length ? <ul className="rio-list rio-list--bad">{result.obstacles.map((t) => <li key={t}>{t}</li>)}</ul> : null}
              {result.missing.length ? <ul className="rio-list rio-list--warn">{result.missing.map((t) => <li key={t}>{t}</li>)}</ul> : null}
              {result.met.length ? <ul className="rio-list rio-list--ok">{result.met.map((t) => <li key={t}>{t}</li>)}</ul> : null}
            </div>
            <div className="rio-ai">
              <button className="button button--secondary" type="button" onClick={askAi} disabled={explaining}>
                {explaining ? "Tar fram förklaring…" : "Förklara resultatet"}
              </button>
              {explanation ? <p className="rio-ai__answer">{explanation}</p> : null}
            </div>
            <p className="rio-foot">
              Beräkningen är preliminär. <a href="/kontakt?stod=Regionalt%20investeringsst%C3%B6d">Kontakta Tillväxt Nord</a> för en kostnadsfri analys.
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

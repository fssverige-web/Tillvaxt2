import { AREA_BY_KOMMUN, DESO_EXCEPTION_KOMMUNER, RULES, type Area, type Size } from "./rules";

export type Tri = "yes" | "no" | "unknown";

export const INVESTMENT_TYPES = [
  { id: "machines", label: "Maskiner och produktionsutrustning" },
  { id: "equipment", label: "Inventarier" },
  { id: "buildings", label: "Byggnader och lokaler" },
  { id: "renovation", label: "Ombyggnation och utbyggnad" },
  { id: "land", label: "Mark" },
  { id: "intangible", label: "Immateriella tillgångar" },
  { id: "other", label: "Annan investering" },
] as const;
export type InvestmentType = (typeof INVESTMENT_TYPES)[number]["id"];

export type Answers = {
  kommun: string;
  postnummer: string;
  address: string;
  inCentralOrt: Tri; // endast för kommuner med undantagna DeSO-områden
  staff: number | null;
  turnoverMsek: number | null;
  balanceMsek: number | null;
  inGroup: Tri;
  groupStaff: number | null;
  groupTurnoverMsek: number | null;
  groupBalanceMsek: number | null;
  types: InvestmentType[];
  costs: Partial<Record<InvestmentType, number | null>>; // kr exkl. moms
  usedMachines: Tri;
  intangibleFromThirdParty: Tri;
  newActivity: Tri; // stora företag: ny verksamhet på platsen
  started: Tri;
  bindingOrders: Tri;
  startDate: string;
  otherAid: Tri;
  otherAidSek: number | null;
  newJobs: number | null;
  capacityIncrease: Tri;
  newProducts: Tri;
  turnoverIncrease: Tri;
  development: string;
};

export const EMPTY_ANSWERS: Answers = {
  kommun: "", postnummer: "", address: "", inCentralOrt: "unknown",
  staff: null, turnoverMsek: null, balanceMsek: null, inGroup: "no",
  groupStaff: null, groupTurnoverMsek: null, groupBalanceMsek: null,
  types: [], costs: {}, usedMachines: "no", intangibleFromThirdParty: "yes", newActivity: "unknown",
  started: "no", bindingOrders: "no", startDate: "", otherAid: "no", otherAidSek: null,
  newJobs: null, capacityIncrease: "unknown", newProducts: "unknown", turnoverIncrease: "unknown", development: "",
};

export type AreaCheck = { area: Area | null; status: "in" | "out" | "uncertain" | "unknown"; note?: string };

export function normalizeKommun(name: string): string {
  return name.trim().replace(/\s+kommun$/i, "").toLowerCase();
}

export function checkArea(kommun: string, inCentralOrt: Tri, known: string[]): AreaCheck {
  const n = normalizeKommun(kommun);
  if (!n) return { area: null, status: "unknown" };
  const match = known.find((k) => k.toLowerCase() === n);
  if (!match) return { area: null, status: "unknown", note: "Kommunen hittades inte. Välj en kommun i listan." };
  const area = AREA_BY_KOMMUN[match] ?? null;
  if (!area) return { area: null, status: "out", note: `${match} ligger inte inom något stödområde för regionalt investeringsstöd.` };
  if (DESO_EXCEPTION_KOMMUNER.includes(match)) {
    if (inCentralOrt === "no") return { area, status: "in" };
    return {
      area,
      status: "uncertain",
      note: `Delar av ${match}s tätort (vissa DeSO-områden) är undantagna från stödområdet. Den exakta adressen måste kontrolleras mot förordning (1999:1382).`,
    };
  }
  return { area, status: "in" };
}

export type SizeCheck = { size: Size | null; basis: "own" | "group"; note?: string };

export function companySize(a: Pick<Answers, "staff" | "turnoverMsek" | "balanceMsek" | "inGroup" | "groupStaff" | "groupTurnoverMsek" | "groupBalanceMsek">): SizeCheck {
  const useGroup = a.inGroup === "yes";
  const staff = useGroup ? a.groupStaff : a.staff;
  const t = useGroup ? a.groupTurnoverMsek : a.turnoverMsek;
  const b = useGroup ? a.groupBalanceMsek : a.balanceMsek;
  const basis = useGroup ? "group" : "own";
  if (a.inGroup === "unknown") return { size: null, basis, note: "Ägarförhållandena behöver klargöras innan företagsstorleken kan avgöras." };
  if (staff == null || t == null || b == null) return { size: null, basis, note: "Antal anställda, omsättning och balansomslutning krävs." };
  const eur = (msek: number) => (msek * 1_000_000) / RULES.eurSek;
  const { small, medium } = RULES.sme;
  const fin = (lim: { turnover: number; balance: number }) => eur(t) <= lim.turnover || eur(b) <= lim.balance;
  if (staff < small.staff && fin(small)) return { size: "small", basis };
  if (staff < medium.staff && fin(medium)) return { size: "medium", basis };
  return { size: "large", basis };
}

export type Result = {
  status: "ok" | "uncertain" | "blocked";
  area: AreaCheck;
  size: SizeCheck;
  rate: number | null;
  totalInvestment: number;
  eligibleCosts: number;
  excluded: { label: string; amount: number; reason: string }[];
  aid: number | null;
  met: string[];
  missing: string[];
  obstacles: string[];
  checks: string[];
};

export function calculate(a: Answers, known: string[]): Result {
  const area = checkArea(a.kommun, a.inCentralOrt, known);
  const size = companySize(a);
  const met: string[] = [];
  const missing: string[] = [];
  const obstacles: string[] = [];
  const checks: string[] = [];
  const excluded: Result["excluded"] = [];

  if (area.status === "in") met.push(`Investeringsplatsen ligger i stödområde ${area.area}.`);
  if (area.status === "out") obstacles.push(area.note!);
  if (area.status === "uncertain") checks.push(area.note!);
  if (area.status === "unknown") missing.push(area.note ?? "Kommun för investeringen saknas.");
  if (!a.address.trim()) missing.push("Exakt investeringsadress saknas.");

  if (size.size) met.push(`Företaget räknas som ${sizeLabel(size.size).toLowerCase()} enligt EU:s definition${size.basis === "group" ? " (baserat på hela koncernen/ägargruppen)" : ""}.`);
  else missing.push(size.note!);
  if (a.inGroup === "yes") checks.push("Partnerföretag (25–50 % ägande) ska räknas in proportionellt. Kontrollera att siffrorna för ägargruppen är korrekt sammanräknade.");

  // Kostnader
  let total = 0;
  let tangible = 0;
  let intangible = 0;
  for (const t of a.types) {
    const label = INVESTMENT_TYPES.find((x) => x.id === t)!.label;
    const v = a.costs[t];
    if (v == null || !(v > 0)) {
      missing.push(`Kostnad för ${label.toLowerCase()} saknas.`);
      continue;
    }
    total += v;
    if (t === "land") { excluded.push({ label, amount: v, reason: "Mark räknas normalt inte som stödberättigande kostnad." }); continue; }
    if (t === "other") { excluded.push({ label, amount: v, reason: "Typen av investering behöver bedömas individuellt." }); checks.push("Beskriv \"annan investering\" närmare för en bedömning av om den kan räknas med."); continue; }
    if (t === "machines" && a.usedMachines === "yes") {
      if (size.size === "large") { excluded.push({ label, amount: v, reason: "Begagnade maskiner är normalt inte stödberättigande för stora företag." }); continue; }
      checks.push("Begagnade maskiner kräver intyg om att de inte tidigare finansierats med offentligt stöd.");
    }
    if (t === "intangible") {
      if (a.intangibleFromThirdParty === "no") { excluded.push({ label, amount: v, reason: "Immateriella tillgångar måste förvärvas från tredje part på marknadsmässiga villkor." }); continue; }
      intangible += v;
      continue;
    }
    tangible += v;
  }
  if (!a.types.length) missing.push("Välj minst en investeringstyp.");

  if (size.size === "large" && intangible > 0) {
    const cap = tangible; // immateriella ≤ 50 % av totala stödberättigande kostnader ⇔ ≤ materiella
    if (intangible > cap) {
      excluded.push({ label: "Immateriella tillgångar (överskjutande del)", amount: intangible - cap, reason: "För stora företag får immateriella tillgångar utgöra högst 50 % av de stödberättigande kostnaderna." });
      intangible = cap;
    }
  }
  const eligible = tangible + intangible;
  if (eligible > 0) met.push("Det finns kostnader som normalt kan vara stödberättigande.");

  // Incitamentseffekt
  if (a.started === "yes") obstacles.push("Investeringen har redan påbörjats. Stöd får normalt bara lämnas om ansökan lämnas in innan arbetet startar (krav på incitamentseffekt).");
  if (a.bindingOrders === "yes") obstacles.push("Bindande beställningar eller avtal har redan tecknats. Det räknas normalt som att investeringen har påbörjats.");
  if (a.started === "unknown" || a.bindingOrders === "unknown") checks.push("Klargör om investeringen eller bindande beställningar redan har påbörjats.");
  if (a.started === "no" && a.bindingOrders === "no") met.push("Investeringen har inte påbörjats – kravet på incitamentseffekt kan uppfyllas om ansökan lämnas in före start.");

  // Stora företag
  if (size.size === "large") {
    if (a.newActivity === "no") obstacles.push("Stora företag kan endast få regionalt investeringsstöd för investeringar i ny ekonomisk verksamhet i området.");
    else if (a.newActivity === "unknown") checks.push("För stora företag krävs att investeringen avser ny ekonomisk verksamhet i området.");
    else met.push("Investeringen avser ny ekonomisk verksamhet, vilket krävs för stora företag.");
    checks.push("Stöd till stora företag beviljas restriktivt och kräver särskild prövning.");
  }

  // Beräkning
  let rate: number | null = null;
  let aid: number | null = null;
  if (area.area && size.size) {
    rate = RULES.rates[area.area][size.size];
    const eurEligible = eligible / RULES.eurSek;
    const { firstTierEur, secondTierEur } = RULES.largeProject;
    if (eurEligible > firstTierEur) {
      const rLarge = RULES.rates[area.area].large;
      const A = firstTierEur * RULES.eurSek;
      const B = Math.min(eligible, secondTierEur * RULES.eurSek) - A;
      aid = Math.round(rLarge * (A + 0.5 * B));
      checks.push("Stort investeringsprojekt (över 50 miljoner euro): stödnivån trappas ned och projektet kan behöva anmälas till EU-kommissionen.");
    } else {
      aid = Math.round(eligible * rate);
    }
    if (a.otherAid === "yes") {
      if (a.otherAidSek == null) missing.push("Belopp för annat offentligt stöd till samma investering saknas.");
      else {
        aid = Math.max(0, aid - a.otherAidSek);
        checks.push("Annat offentligt stöd för samma kostnader har räknats av (kumulering). Den sammanlagda stödnivån får inte överskridas.");
      }
    } else if (a.otherAid === "unknown") checks.push("Klargör om annat offentligt stöd har sökts för samma investering.");
    if (aid > 0 && aid < RULES.minAidSek) checks.push(`Beräknat stöd understiger ${fmt(RULES.minAidSek)}, som ofta är minsta stödbelopp.`);
  }
  if (total > RULES.tillvaxtverketThresholdSek) checks.push("Investeringen överstiger 25 miljoner kronor – ansökan hanteras då normalt av Tillväxtverket.");
  checks.push("Ansvarig myndighet kan sätta en lägre stödnivå, bland annat utifrån investeringens effekt på sysselsättningen.");
  if (a.newJobs == null) missing.push("Antal nya arbetstillfällen saknas – det påverkar ofta bedömningen.");
  else if (a.newJobs > 0) met.push(`Investeringen förväntas skapa ${a.newJobs} nya arbetstillfällen.`);

  const blocking = obstacles.length > 0;
  const status: Result["status"] = blocking ? "blocked" : aid == null || missing.length || area.status !== "in" ? "uncertain" : "ok";
  return { status, area, size, rate, totalInvestment: total, eligibleCosts: eligible, excluded, aid, met, missing, obstacles, checks };
}

export function sizeLabel(s: Size) {
  return s === "small" ? "Litet företag" : s === "medium" ? "Medelstort företag" : "Stort företag";
}
export function fmt(n: number) {
  return new Intl.NumberFormat("sv-SE", { maximumFractionDigits: 0 }).format(n) + " kr";
}

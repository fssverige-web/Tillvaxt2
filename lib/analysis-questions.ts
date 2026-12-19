// Shared by the analysis form (client) and the e-mail builder (server).
// The server validates submitted answers against these definitions.

export type AnswerValue = string | string[];
export type Answers = Record<string, AnswerValue>;

export type Question = {
  id: string;
  number: number;
  label: string;
  kind: "text" | "number" | "radio" | "checkbox" | "textarea" | "energy";
  options?: readonly string[];
  required?: boolean;
  placeholder?: string;
  maxLength?: number;
  autoComplete?: string;
  /** Follow-up shown only when another answer makes it relevant. */
  followUp?: { id: string; label: string; showWhen: string; placeholder?: string };
  showIf?: (answers: Answers) => boolean;
};

export type Section = { title: string; questions: Question[] };

const YN = ["Ja", "Nej"] as const;
const YNV = ["Ja", "Nej", "Vet ej"] as const;
const YNIV = ["Ja", "Nej", "Inte aktuellt", "Vet ej"] as const;

export const ENERGY_UNITS = ["kWh", "MWh"] as const;
export const ENERGY_UNKNOWN = "Vet ej";

export const SECTIONS: Section[] = [
  {
    title: "Företagsuppgifter",
    questions: [
      { id: "companyName", number: 1, label: "Företagets namn", kind: "text", required: true, maxLength: 200, autoComplete: "organization" },
      { id: "orgnr", number: 2, label: "Organisationsnummer", kind: "text", required: true, maxLength: 20, placeholder: "t.ex. 556123-4567" },
      { id: "address", number: 3, label: "Företagets verksamhetsadress", kind: "text", required: true, maxLength: 300, autoComplete: "street-address" },
      { id: "startYear", number: 4, label: "Vilket år startades företaget?", kind: "number", required: true, placeholder: "t.ex. 2015" },
      { id: "owners", number: 5, label: "Hur många delägare har företaget?", kind: "radio", required: true, options: ["1", "2", "3", "4", "5 eller fler"] },
      { id: "ownersSalary", number: 6, label: "Har fler än en delägare tagit ut lön från företaget?", kind: "radio", required: true, options: YN },
      {
        id: "ownersOtherCompanies", number: 7, label: "Äger någon av delägarna även andra företag? Om ja, vilka bolag?", kind: "radio", required: true, options: YN,
        followUp: { id: "ownersOtherCompaniesList", label: "Vilka bolag?", showWhen: "Ja", placeholder: "Ange företagens namn och gärna organisationsnummer." },
      },
      { id: "linkedCompanies", number: 8, label: "Har företaget andra bolag med gemensam ägare eller gemensam ledning?", kind: "radio", required: true, options: YNV },
      { id: "employees", number: 9, label: "Hur många anställda har företaget idag?", kind: "radio", required: true, options: ["0", "1", "2", "3–5", "6–10", "11–20", "Fler än 20"] },
    ],
  },
  {
    title: "Personal och anställningar",
    questions: [
      { id: "firstEmployeeStayed", number: 10, label: "Var den första anställda i bolaget kvar när den 2:a anställdes?", kind: "radio", required: true, options: ["Ja", "Nej", "Inte aktuellt"] },
      { id: "firstTwoEmployees", number: 11, label: "Har de första två anställda jobbat minst 3 månader och minst 20 timmar i veckan?", kind: "radio", required: true, options: YNIV },
      { id: "newHireOwner", number: 12, label: "Är den nya medarbetaren eller medarbetarna delägare eller företagsledare i företaget?", kind: "radio", required: true, options: YNV },
      { id: "newHireRelated", number: 13, label: "Är den nya medarbetaren närstående till någon av företagets delägare eller företagsledare?", kind: "radio", required: true, options: YNV },
      { id: "newHirePrevEmployer", number: 14, label: "Har den nya medarbetaren varit anställd i ett annat företag som ägs eller drivs av samma arbetsgivare eller närstående under innevarande eller något av de tre föregående kalenderåren?", kind: "radio", required: true, options: YNV },
    ],
  },
  {
    title: "Tidigare stöd och bidrag",
    questions: [
      { id: "previousSupport", number: 15, label: "Har företaget tidigare fått statliga stöd eller bidrag?", kind: "radio", required: true, options: YNV },
      { id: "deMinimis", number: 16, label: "Har företaget eller företag inom samma intressegemenskap fått EU-stöd av mindre betydelse (de minimis) under de senaste tre åren?", kind: "radio", required: true, options: YNV },
      {
        id: "previousSupportDetails", number: 17, label: "Om ja, ange vilka stöd och ungefärliga belopp som erhållits.", kind: "textarea", maxLength: 3000,
        placeholder: "T.ex. vilket stöd, från vilken myndighet, år och ungefärligt belopp.",
        showIf: (a) => a["previousSupport"] === "Ja" || a["deMinimis"] === "Ja",
      },
    ],
  },
  {
    title: "Investeringar och utveckling",
    questions: [
      { id: "plansInvestment", number: 18, label: "Planerar företaget att göra investeringar under de kommande 12 månaderna?", kind: "radio", required: true, options: YNV },
      { id: "investmentTypes", number: 19, label: "Vilken typ av investeringar planeras? Välj ett eller flera alternativ.", kind: "checkbox", options: ["Maskiner och utrustning", "Byggnader och lokaler", "Produktionsutrustning", "IT och digitalisering", "Fordon och transport", "Energi och miljö", "Produkt- och tjänsteutveckling", "Annat"] },
      { id: "investmentSize", number: 20, label: "Ungefär hur stora investeringar planeras? Välj ett alternativ.", kind: "radio", required: true, options: ["Under 100 000 kr", "100 000–500 000 kr", "500 000–1 000 000 kr", "1 000 000–3 000 000 kr", "3 000 000–5 000 000 kr", "Över 5 000 000 kr", "Vet ej"] },
      { id: "plansExpansion", number: 21, label: "Planerar företaget att expandera eller utveckla verksamheten?", kind: "radio", required: true, options: YNV },
      { id: "investmentDescription", number: 22, label: "Beskriv företagets planerade investeringar eller utvecklingsprojekt.", kind: "textarea", maxLength: 5000, placeholder: "Beskriv kort vad ni vill genomföra, när och varför." },
    ],
  },
  {
    title: "Energi och energieffektivisering",
    questions: [
      { id: "energyUse", number: 23, label: "Hur stor är företagets genomsnittliga årliga energianvändning under de senaste tre åren?", kind: "energy" },
      { id: "energyAudit", number: 24, label: "Har företaget genomfört en energikartläggning eller energigenomgång?", kind: "radio", required: true, options: ["Ja", "Nej", "Planerar att göra det", "Vet ej"] },
      { id: "energyInvestment", number: 25, label: "Planerar företaget att genomföra investeringar som minskar energianvändningen?", kind: "radio", required: true, options: YNV },
      { id: "energyMeasures", number: 26, label: "Vilken typ av energieffektiviserande åtgärder planerar företaget? Välj ett eller flera alternativ.", kind: "checkbox", options: ["Energieffektivare maskiner och utrustning", "Förbättrad ventilation och uppvärmning", "Isolering och energieffektivisering av byggnader", "Belysning", "Solenergi eller annan lokal energiproduktion", "Energilagring", "Styr- och reglerteknik", "Annat"] },
      { id: "energyCost", number: 27, label: "Hur stor är den uppskattade investeringskostnaden?", kind: "radio", required: true, options: ["Under 100 000 kr", "100 000–500 000 kr", "500 000–1 000 000 kr", "1 000 000–3 000 000 kr", "Över 3 000 000 kr", "Vet ej"] },
      { id: "energyStarted", number: 28, label: "Har investeringen påbörjats eller har bindande beställning gjorts?", kind: "radio", required: true, options: ["Ja", "Nej", "Delvis"] },
      { id: "energyLegalRequirement", number: 29, label: "Är investeringen ett krav enligt lag eller myndighetsbeslut?", kind: "radio", required: true, options: YNV },
      { id: "energyGridSecurity", number: 30, label: "Bidrar åtgärden till att stärka elsystemets leveranssäkerhet eller minska energisystemets sårbarhet?", kind: "radio", required: true, options: YNV },
    ],
  },
];

export const CONSENT_TEXT =
  "Jag godkänner att Tillväxtcentrum behandlar de uppgifter jag lämnar för att kunna hantera min förfrågan om en kostnadsfri företagsanalys.";

export const ALL_QUESTIONS = SECTIONS.flatMap((s) => s.questions);

export const ORGNR_PATTERN = /^(\d{6}|\d{8})-?\d{4}$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const asString = (v: AnswerValue | undefined) => (typeof v === "string" ? v.trim() : "");

export function isVisible(q: Question, answers: Answers): boolean {
  return q.showIf ? q.showIf(answers) : true;
}

/** Returns an error message per field id; empty object when the section is valid. */
export function validateQuestions(questions: Question[], answers: Answers): Record<string, string> {
  const errors: Record<string, string> = {};
  const currentYear = new Date().getFullYear();
  for (const q of questions) {
    if (!isVisible(q, answers)) continue;
    const value = asString(answers[q.id]);
    if (q.kind === "energy") {
      const amount = asString(answers["energyUse"]);
      if (amount && !/^\d+([.,]\d+)?$/.test(amount.replace(/\s/g, ""))) errors[q.id] = "Ange energianvändningen som ett tal, eller välj Vet ej.";
      continue;
    }
    if (q.required && !value) {
      errors[q.id] = q.kind === "radio" ? "Välj ett alternativ." : "Fältet är obligatoriskt.";
      continue;
    }
    if (q.id === "orgnr" && value && !ORGNR_PATTERN.test(value.replace(/\s/g, ""))) errors[q.id] = "Ange ett giltigt organisationsnummer, t.ex. 556123-4567.";
    if (q.kind === "number" && value) {
      const year = Number(value);
      if (!Number.isInteger(year) || year < 1800 || year > currentYear) errors[q.id] = `Ange ett årtal mellan 1800 och ${currentYear}.`;
    }
    if (q.followUp && value === q.followUp.showWhen && !asString(answers[q.followUp.id])) errors[q.followUp.id] = "Ange vilka bolag det gäller.";
  }
  return errors;
}

export type Contact = { contactName: string; contactEmail: string; contactPhone: string; consent: boolean };

export function validateContact(c: Contact): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!c.contactName.trim()) errors["contactName"] = "Fältet är obligatoriskt.";
  if (!c.contactEmail.trim()) errors["contactEmail"] = "Fältet är obligatoriskt.";
  else if (!EMAIL_PATTERN.test(c.contactEmail.trim())) errors["contactEmail"] = "Ange en giltig e-postadress.";
  if (!c.contactPhone.trim()) errors["contactPhone"] = "Fältet är obligatoriskt.";
  else if (!/^[+\d][\d\s()-]{5,}$/.test(c.contactPhone.trim())) errors["contactPhone"] = "Ange ett giltigt telefonnummer.";
  if (!c.consent) errors["consent"] = "Du behöver godkänna villkoret för att kunna skicka in.";
  return errors;
}

/** Keep only known fields and allowed option values. */
export function sanitizeAnswers(raw: Answers): Answers {
  const clean: Answers = {};
  for (const q of ALL_QUESTIONS) {
    const v = raw[q.id];
    if (q.kind === "checkbox") {
      if (Array.isArray(v)) clean[q.id] = v.filter((x) => q.options?.includes(x));
      continue;
    }
    if (typeof v !== "string") continue;
    const s = v.trim().slice(0, q.maxLength ?? 300);
    if (q.kind === "radio" && !q.options?.includes(s)) continue;
    clean[q.id] = s;
    if (q.followUp) {
      const f = raw[q.followUp.id];
      if (typeof f === "string" && s === q.followUp.showWhen) clean[q.followUp.id] = f.trim().slice(0, 2000);
    }
  }
  if (typeof raw["energyUnit"] === "string" && (ENERGY_UNITS as readonly string[]).includes(raw["energyUnit"])) clean["energyUnit"] = raw["energyUnit"];
  if (raw["energyUnknown"] === "true") clean["energyUnknown"] = "true";
  return clean;
}

/** Human-readable answer for the e-mail. */
export function formatAnswer(q: Question, answers: Answers): string {
  if (!isVisible(q, answers)) return "Ej aktuellt (följdfråga visades inte)";
  if (q.kind === "energy") {
    if (answers["energyUnknown"] === "true") return ENERGY_UNKNOWN;
    const amount = asString(answers["energyUse"]);
    return amount ? `${amount} ${asString(answers["energyUnit"]) || "kWh"}` : "Ej besvarad";
  }
  const v = answers[q.id];
  const main = Array.isArray(v) ? v.join(", ") : asString(v);
  if (!main) return "Ej besvarad";
  if (q.followUp && main === q.followUp.showWhen) {
    const extra = asString(answers[q.followUp.id]);
    return extra ? `${main}\n${q.followUp.label} ${extra}` : main;
  }
  return main;
}

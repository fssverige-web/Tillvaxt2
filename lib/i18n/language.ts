import english from "./en.json";

export type Language = "sv" | "en";
const translations: Record<string, string> = {
  ...Object.fromEntries(Object.entries(english).map(([key, value]) => [key, value.replace(/(?:The |the )?[Gg]rowth [Cc]enter/g, "Tillväxtcentrum")])),
  "Tillväxtcentrum": "Tillväxtcentrum",
  "Kontaktperson": "Contact person", "E-postadress": "Email address",
  "E-post": "Email", "Meddelande": "Message", "Underlag (valfritt)": "Supporting documents (optional)",
  "Skicka meddelande": "Send message", "Personlig kontaktperson": "Dedicated contact person",
  "Telefonnummer": "Phone number", "Eftermiddag": "Afternoon", "Spelar ingen roll": "Any time",
  "SIDKARTA": "SITEMAP", "Villkor": "Terms", "VERKTYG": "TOOLS",
  "Tidpunkt": "Timing", "Utveckling": "Development", "Postnummer": "Postal code",
  "Investeringsadress": "Investment address", "Investeringsbelopp": "Investment amount",
  "Regelunderlaget kontrollerades senast": "The rules were last reviewed on",
  "INTEGRITET OCH DATASKYDD": "PRIVACY AND DATA PROTECTION",
  "Personuppgiftsansvarig": "Data controller", "Vilka uppgifter vi behandlar": "Data we process",
  "Vilka personuppgifter vi behandlar": "Personal data we process",
  "Kategori": "Category", "Exempel": "Examples", "Syfte": "Purpose", "Lagringstid": "Retention period",
  "Kontaktuppgifter": "Contact details", "Teknisk information": "Technical information",
  "Funktionella": "Functional", "Funktionell": "Functional", "Statistik": "Statistics",
  "Samtycke": "Consent", "Enligt cookiepolicyn": "As described in the cookie policy",
  "integritetspolicy": "privacy policy", "kontaktsidan": "contact page", "cookiepolicy": "cookie policy",
  "Läs mer i vår": "Read our", "Läs vår": "Read our",
  "Visa resultat": "Show result", "Inventarier": "Equipment", "Mark": "Land", "Annan investering": "Other investment",
  "Mkr": "SEK million", "kr": "SEK",
  "litet företag": "a small enterprise", "medelstort företag": "a medium-sized enterprise", "stort företag": "a large enterprise",
  "Exakt investeringsadress saknas.": "The exact investment address is missing.",
  "integritetspolicyn": "privacy policy",
  "Balansomslutning totalt": "Total balance sheet assets", "Belopp exkl. moms": "Amount excluding VAT",
  "T.ex.": "E.g.",
  " närmare för en bedömning av om den kan räknas med.": " in more detail to assess whether it can be included.",
};
const fragments = Object.entries(translations).filter(([sv, en]) => sv !== en && sv.length > 3).sort(([a], [b]) => b.length - a.length);

export function translateText(text: string, language: Language): string {
  if (language === "sv" || !text.trim()) return text;
  const trimmed = text.trim();
  const direct = translations[trimmed];
  if (direct) return text.replace(trimmed, direct);
  // Dynamic labels include amounts, dates or place names between translated fragments.
  const escaped = fragments.map(([sv]) => sv.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.replace(new RegExp(`(?<![\\p{L}])(?:${escaped.join("|")})(?![\\p{L}])`, "gu"), (match) => translations[match] ?? match);
}

export function readLanguage(storage: Pick<Storage, "getItem">, cookies: string): Language {
  const saved = storage.getItem("tc_language");
  if (saved === "en" || saved === "sv") return saved;
  return /(?:^|;\s*)tc_language=en(?:;|$)/.test(cookies) ? "en" : "sv";
}

export function languageCookie(language: Language, cookies: string): string | null {
  return /(?:^|;\s*)tc_cookie_consent=all(?:;|$)/.test(cookies)
    ? `tc_language=${language}; max-age=31536000; path=/; SameSite=Lax`
    : null;
}
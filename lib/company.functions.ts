import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type CompanyInfo = {
  orgnr: string;
  name: string | null;
  form: string | null;
  address: string | null;
  business: string | null;
  registered: string | null;
};

// Pick the first string found at any of the given nested paths.
function pick(obj: unknown, ...paths: string[][]): string | null {
  for (const path of paths) {
    let cur: any = obj;
    for (const k of path) cur = Array.isArray(cur) ? cur[0]?.[k] : cur?.[k];
    if (Array.isArray(cur)) cur = cur[0];
    if (typeof cur === "string" && cur.trim()) return cur.trim();
  }
  return null;
}

export const lookupCompany = createServerFn({ method: "POST" })
  .validator((d) => z.object({ orgnr: z.string().regex(/^\d{10}$|^\d{12}$/) }).parse(d))
  .handler(async ({ data }): Promise<{ company: CompanyInfo | null; error: string | null }> => {
    const id = process.env["BOLAGSVERKET_CLIENT_ID"];
    const secret = process.env["BOLAGSVERKET_CLIENT_SECRET"];
    if (!id || !secret) return { company: null, error: "Tjänsten är inte konfigurerad" };
    // Credentials are issued for Bolagsverket's acceptance environment; set BOLAGSVERKET_ENV=prod for production.
    const prod = process.env["BOLAGSVERKET_ENV"] === "prod";
    const portal = prod ? "https://portal.api.bolagsverket.se" : "https://portal-accept2.api.bolagsverket.se";
    const gw = prod ? "https://gw.api.bolagsverket.se" : "https://gw-accept2.api.bolagsverket.se";
    try {
      const tokRes = await fetch(`${portal}/oauth2/token`, {
        method: "POST",
        headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}`, "Content-Type": "application/x-www-form-urlencoded" },
        body: "grant_type=client_credentials&scope=vardefulla-datamangder:read vardefulla-datamangder:ping",
      });
      const tok = (await tokRes.json()) as { access_token?: string };
      if (!tok.access_token) { console.error("Bolagsverket token failed", tokRes.status); return { company: null, error: "Kunde inte nå Bolagsverket" }; }
      const res = await fetch(`${gw}/vardefulla-datamangder/v1/organisationer`, {
        method: "POST",
        headers: { Authorization: `Bearer ${tok.access_token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ identitetsbeteckning: data.orgnr }),
      });
      const json: any = await res.json();
      if (!res.ok) { console.error("Bolagsverket lookup", res.status, json?.detail); return { company: null, error: "Hittade inget företag med det organisationsnumret" }; }
      const o = json?.organisationer?.[0];
      if (!o) return { company: null, error: "Hittade inget företag med det organisationsnumret" };
      const street = pick(o, ["postadressOrganisation", "postadress", "utdelningsadress"]);
      const zip = pick(o, ["postadressOrganisation", "postadress", "postnummer"]);
      const city = pick(o, ["postadressOrganisation", "postadress", "postort"]);
      return {
        error: null,
        company: {
          orgnr: data.orgnr,
          name: pick(o, ["organisationsnamn", "organisationsnamnLista", "namn"], ["organisationsnamn", "namn"], ["namn"]),
          form: pick(o, ["organisationsform", "klartext"], ["juridiskForm", "klartext"]),
          address: [street, [zip, city].filter(Boolean).join(" ")].filter(Boolean).join(", ") || null,
          business: pick(o, ["verksamhetsbeskrivning", "beskrivning"], ["naringsgrenOrganisation", "sni", "klartext"]),
          registered: pick(o, ["organisationsdatum", "registreringsdatum"], ["registreringsdatum"]),
        },
      };
    } catch (e) {
      console.error("Bolagsverket error", e);
      return { company: null, error: "Kunde inte nå Bolagsverket just nu" };
    }
  });

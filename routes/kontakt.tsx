import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import body from "../content/kontakt.html?raw";
import { SitePage } from "@/components/SitePage";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt – Tillväxtcentrum" },
      { name: "description", content: "Kontakta Tillväxtcentrum för en kostnadsfri första bedömning av vilka statliga stöd och bidrag ert företag kan söka." },
      { property: "og:title", content: "Kontakt – Tillväxtcentrum" },
      { property: "og:description", content: "Kontakta Tillväxtcentrum för en kostnadsfri första bedömning av vilka statliga stöd och bidrag ert företag kan söka." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: "/site/tc.css" },
      { rel: "stylesheet", href: "/site/extras.css" },
    ],
  }),
  component: Kontakt,
});

function Kontakt() {
  // Carry the chosen support from Stödguiden into the message field.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const stod = q.get("stod");
    if (!stod) return;
    const text = q.get("fraga") === "kontroll"
      ? `Vi vill kontrollera om vårt företag kan söka: ${stod}.`
      : `Vi vill ha hjälp med ansökan om: ${stod}.`;
    const fill = () => {
      const el = document.getElementById("contact-message") as HTMLTextAreaElement | null;
      if (el && !el.value) { el.value = text + "\n\n"; return true; }
      return Boolean(el);
    };
    if (!fill()) { const t = window.setInterval(() => { if (fill()) window.clearInterval(t); }, 100); window.setTimeout(() => window.clearInterval(t), 3000); }
  }, []);
  return <SitePage html={body} />;
}

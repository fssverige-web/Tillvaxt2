import { createFileRoute } from "@tanstack/react-router";
import body from "../content/integritetspolicy.html?raw";
import { SitePage } from "@/components/SitePage";

export const Route = createFileRoute("/integritetspolicy")({
  head: () => ({
    meta: [
      { title: "Integritetspolicy – Tillväxt Nord" },
      { name: "description", content: "Läs om hur Tillväxt Nord behandlar personuppgifter när du använder webbplatsen och skickar en förfrågan." },
      { property: "og:title", content: "Integritetspolicy – Tillväxt Nord" },
      { property: "og:description", content: "Läs om hur Tillväxt Nord behandlar personuppgifter när du använder webbplatsen och skickar en förfrågan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "stylesheet", href: "/site/tc.css" }, { rel: "stylesheet", href: "/site/extras.css" }],
  }),
  component: Integritetspolicy,
});

function Integritetspolicy() {
  return <SitePage html={body} />;
}

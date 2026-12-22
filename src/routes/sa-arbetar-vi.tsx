import { createFileRoute } from "@tanstack/react-router";
import body from "../content/sa-arbetar-vi.html?raw";
import { SitePage } from "@/components/SitePage";

export const Route = createFileRoute("/sa-arbetar-vi")({
  head: () => ({
    meta: [
      { title: "Så arbetar vi – Tillväxt Nord" },
      { name: "description", content: "Från kostnadsfri kartläggning till färdig ansökan – så hjälper Tillväxt Nord företag med statliga stöd och EU-program." },
      { property: "og:title", content: "Så arbetar vi – Tillväxt Nord" },
      { property: "og:description", content: "Från kostnadsfri kartläggning till färdig ansökan – så hjälper Tillväxt Nord företag med statliga stöd och EU-program." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: "/site/tc.css" },
      { rel: "stylesheet", href: "/site/extras.css" },
    ],
  }),
  component: SaArbetarVi,
});

function SaArbetarVi() {
  return <SitePage html={body} />;
}

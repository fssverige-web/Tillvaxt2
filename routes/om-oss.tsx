import { createFileRoute } from "@tanstack/react-router";
import body from "../content/om-oss.html?raw";
import { SitePage } from "@/components/SitePage";

export const Route = createFileRoute("/om-oss")({
  head: () => ({
    meta: [
      { title: "Om oss – Tillväxtcentrum" },
      { name: "description", content: "Tillväxtcentrum hjälper svenska företag att hitta statliga stöd och EU-finansiering och att genomföra ansökningsprocessen." },
      { property: "og:title", content: "Om oss – Tillväxtcentrum" },
      { property: "og:description", content: "Tillväxtcentrum hjälper svenska företag att hitta statliga stöd och EU-finansiering och att genomföra ansökningsprocessen." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: "/site/tc.css" },
      { rel: "stylesheet", href: "/site/extras.css" },
    ],
  }),
  component: OmOss,
});

function OmOss() {
  return <SitePage html={body} />;
}

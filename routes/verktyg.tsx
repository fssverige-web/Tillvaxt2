import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "@/components/SitePage";
import { RioCalculator } from "@/components/RioCalculator";

const TITLE = "Verktyg: beräkna investeringsstöd – Tillväxtcentrum";
const DESC = "Beräkna hur mycket ni kan få tillbaka i investeringsstöd. Gäller företag i stödberättigade regioner. Preliminär bedömning – kostnadsfri analys.";

export const Route = createFileRoute("/verktyg")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: "/site/tc.css" },
      { rel: "stylesheet", href: "/site/extras.css" },
    ],
  }),
  component: Verktyg,
});

function Verktyg() {
  return (
    <SitePage html="">
      <RioCalculator />
    </SitePage>
  );
}

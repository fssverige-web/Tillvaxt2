import { createFileRoute, notFound } from "@tanstack/react-router";
import programsData from "@/lib/programs.json";
import type { SupportProgram } from "@/lib/site.functions";
import { SitePage } from "@/components/SitePage";
import { ProgramDetail } from "@/components/SupportSelector";

const programs = programsData as unknown as SupportProgram[];

export const Route = createFileRoute("/stod/$id")({
  loader: ({ params }) => {
    const p = programs.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData: p }) => {
    const title = p ? `${p.name} | Tillväxtcentrum` : "Stöd | Tillväxtcentrum";
    const desc = p?.description ?? "Information om stödet.";
    return {
      meta: [
        { title }, { name: "description", content: desc },
        { property: "og:title", content: title }, { property: "og:description", content: desc },
        { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "stylesheet", href: "/site/tc.css" }, { rel: "stylesheet", href: "/site/extras.css" }],
    };
  },
  component: Page,
});

function Page() {
  const p = Route.useLoaderData();
  return (
    <SitePage html="">
      <section className="vn-stod-page"><div className="container">
        <p className="vn-crumbs"><a href="/">← Tillbaka till startsidan</a></p>
        <ProgramDetail p={p} />
        <p className="support-selector__disclaimer">Ansvarig myndighet ({p.authority}) beslutar om stödet. Tillväxtcentrum hjälper företaget att hitta och söka stödet.</p>
      </div></section>
    </SitePage>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import header from "../content/header.html?raw";
import body from "../content/cookiepolicy.html?raw";
import footer from "../content/footer.html?raw";

export const Route = createFileRoute("/cookiepolicy")({
  head: () => ({
    meta: [
      { title: "Cookiepolicy – Tillväxtcentrum" },
      { name: "description", content: "Läs om vilka cookies Tillväxtcentrums webbplats använder, varför de används och hur du hanterar dem." },
      { property: "og:title", content: "Cookiepolicy – Tillväxtcentrum" },
      { property: "og:description", content: "Läs om vilka cookies Tillväxtcentrums webbplats använder, varför de används och hur du hanterar dem." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "stylesheet", href: "/site/tc.css" }, { rel: "stylesheet", href: "/site/extras.css" }],
  }),
  component: CookiePolicy,
});

function CookiePolicy() {
  return (
    <div>
      <div dangerouslySetInnerHTML={{ __html: header }} />
      <main dangerouslySetInnerHTML={{ __html: body }} />
      <div dangerouslySetInnerHTML={{ __html: footer }} />
    </div>
  );
}

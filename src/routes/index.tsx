import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef } from "react";
import body from "../site-body.html?raw";
import { SupportOverview } from "@/components/SupportOverview";
import { submitInquiry } from "@/lib/site.functions";
import { lookupCompany } from "@/lib/company.functions";

const OPEN = '<section class="eligibility-section" id="kontrollera" aria-labelledby="eligibility-title">';
const SLOT = '<div data-slot="support-selector"></div>';
const SECTION_CLOSE = "</section>";
const SLOT_END = body.indexOf(SLOT) + SLOT.length;
const SECTION_END = body.indexOf(SECTION_CLOSE, SLOT_END);
const BEFORE = body.slice(0, body.indexOf(OPEN));
const INNER = body.slice(body.indexOf(OPEN) + OPEN.length, body.indexOf(SLOT));
const COMPACT_INSIGHTS = body.slice(SLOT_END, SECTION_END);
const AFTER = body.slice(SECTION_END + SECTION_CLOSE.length);
const INVEST = '<section class="tn-invest"';
const AFTER_PROCESS = AFTER.slice(0, AFTER.indexOf(INVEST));
const AFTER_REST = AFTER.slice(AFTER.indexOf(INVEST));
const TITLE = "Svenska företagsstöd – Tillväxt Nord";
const DESCRIPTION =
  "Har ert företag pengar att hämta? Vi hjälper företag att hitta och söka statliga stöd, bidrag och finansiering. Kostnadsfri analys, svar inom 2 arbetsdagar – ingen träff, ingen kostnad.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: "/site/tc.css" },
      { rel: "stylesheet", href: "/site/extras.css" },
    ],
  }),
  component: Index,
});

function Index() {
  const root = useRef<HTMLDivElement>(null);
  const submit = useServerFn(submitInquiry);
  const lookup = useServerFn(lookupCompany);
  useEffect(() => {
    const el = root.current;
    if (!el) return;

    // Live support guide in place of the static copy

    // Cookie notice
    const notice = el.querySelector<HTMLElement>(".cookie-notice");
    const consent = document.cookie.match(/tc_cookie_consent=(\w+)/)?.[1];
    if (notice && consent) notice.style.display = "none";

    const newsList = el.querySelector<HTMLElement>("#nf-news-list");
    const newsArrows = el.querySelectorAll<HTMLButtonElement>("[data-news-scroll]");
    const updateNewsArrows = () => {
      if (!newsList) return;
      const max = newsList.scrollWidth - newsList.clientWidth - 1;
      newsArrows.forEach((b) => {
        b.disabled = b.dataset["newsScroll"] === "-1" ? newsList.scrollLeft <= 0 : newsList.scrollLeft >= max;
      });
    };
    updateNewsArrows();
    newsList?.addEventListener("scroll", updateNewsArrows, { passive: true });
    window.addEventListener("resize", updateNewsArrows);
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const btn = t.closest<HTMLElement>(".cookie-notice button[data-consent]");
      if (btn && notice) {
        const v = btn.dataset["consent"] === "all" ? "all" : "necessary";
        document.cookie = `tc_cookie_consent=${v}; max-age=15552000; path=/; SameSite=Lax`;
        if (v === "necessary") document.cookie = "tc_language=; max-age=0; path=/";
        notice.style.display = "none";
      }
      const arrow = t.closest<HTMLButtonElement>("[data-news-scroll]");
      if (arrow && newsList) {
        const dir = Number(arrow.dataset["newsScroll"]);
        const step = newsList.querySelector("li")?.getBoundingClientRect().width ?? newsList.clientWidth;
        newsList.scrollBy({ left: dir * (step + 16) });
      }
      const lang = t.closest<HTMLButtonElement>(".language-option");
      if (lang) {
        el.querySelectorAll(".language-option").forEach((b) => b.setAttribute("aria-pressed", String(b === lang)));
        if (document.cookie.includes("tc_cookie_consent=all"))
          document.cookie = `tc_language=${lang.textContent === "English" ? "en" : "sv"}; max-age=31536000; path=/; SameSite=Lax`;
      }
    };

    const onSubmit = async (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement;
      if (!form.matches("form.assessment-form")) return;
      e.preventDefault();
      const fd = new FormData(form);
      const get = (k: string) => ((fd.get(k) as string | null) || "").trim() || null;
      const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      form.querySelector(".vn-form-error")?.remove();
      form.setAttribute("aria-busy", "true");
      if (btn) btn.disabled = true;
      try {
        await submit({
          data: {
            formType: "assessment",
            page: "/",
            company: [get("company"), get("orgnr") && `(org.nr ${get("orgnr")})`].filter(Boolean).join(" ") || null,
            name: get("name"),
            email: get("email") ?? undefined,
            phone: get("phone"),
            message: get("message"),
          },
        });
        form.innerHTML = `<div role="status"><h3>Tack! Vi har tagit emot er förfrågan.</h3><p>En rådgivare återkommer till er så snart som möjligt.</p></div>`;
      } catch {
        const p = document.createElement("p");
        p.className = "vn-form-error";
        p.setAttribute("role", "alert");
        p.textContent = "Något gick fel. Kontrollera uppgifterna och försök igen.";
        btn?.after(p);
        if (btn) btn.disabled = false;
      } finally {
        form.setAttribute("aria-busy", "false");
      }
    };

    // Company lookup via Bolagsverket when an organisation number is entered
    const input = el.querySelector<HTMLInputElement>("#assessment-company");
    const card = el.querySelector<HTMLElement>(".tn-company-card");
    const orgField = el.querySelector<HTMLInputElement>('input[name="orgnr"]');
    let timer: ReturnType<typeof setTimeout> | undefined;
    let last = "";
    const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
    const onInput = () => {
      if (!input || !card) return;
      clearTimeout(timer);
      const digits = input.value.replace(/[\s-]/g, "");
      if (!/^\d{10}$|^\d{12}$/.test(digits)) {
        if (!/^\d/.test(input.value.trim()) || input.value.trim() === "") { card.hidden = true; }
        else { card.hidden = false; card.innerHTML = `<p class="tn-company-card__hint">Fortsätt skriva organisationsnumret (10 siffror)…</p>`; }
        if (orgField && orgField.value && digits !== orgField.value) orgField.value = "";
        return;
      }
      if (digits === last) return;
      timer = setTimeout(async () => {
        last = digits;
        card.hidden = false;
        card.innerHTML = `<p class="tn-company-card__hint">Hämtar uppgifter från Bolagsverket…</p>`;
        const r = await lookup({ data: { orgnr: digits } }).catch(() => ({ company: null, error: "Kunde inte nå Bolagsverket just nu" }));
        if (!r.company) { card.innerHTML = `<p class="tn-company-card__hint tn-company-card__hint--err">${esc(r.error ?? "Inget resultat")}</p>`; return; }
        const c = r.company;
        if (orgField) orgField.value = c.orgnr;
        if (c.name) input.value = c.name;
        last = input.value.replace(/[\s-]/g, "");
        const row = (k: string, v: string | null) => (v ? `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>` : "");
        card.innerHTML = `<p class="tn-company-card__src">✓ Hämtat från Bolagsverket</p><dl>${row("Företag", c.name)}${row("Org.nr", c.orgnr.replace(/^(\d{6})(\d{4})$/, "$1-$2"))}${row("Bolagsform", c.form)}${row("Adress", c.address)}${row("Verksamhet", c.business)}</dl>`;
      }, 400);
    };
    input?.addEventListener("input", onInput);

    const onAgency = (e: Event) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-agency]");
      if (!a) return;
      e.preventDefault(); e.stopImmediatePropagation();
      window.dispatchEvent(new CustomEvent("tn-agency", { detail: a.dataset["agency"] }));
      document.getElementById("kontrollera")?.scrollIntoView({ behavior: "smooth" });
    };
    el.addEventListener("click", onAgency, true);
    el.addEventListener("click", onClick);
    el.addEventListener("submit", onSubmit);
    return () => {
      el.removeEventListener("click", onAgency, true);
      el.removeEventListener("click", onClick);
      input?.removeEventListener("input", onInput);
      clearTimeout(timer);
      el.removeEventListener("submit", onSubmit);
      newsList?.removeEventListener("scroll", updateNewsArrows);
      window.removeEventListener("resize", updateNewsArrows);
    };
  }, [submit, lookup]);

  return (
    <div ref={root}>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: BEFORE }} />
      <section className="eligibility-section" id="kontrollera" aria-labelledby="eligibility-title">
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: INNER }} />
        <SupportOverview />
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: COMPACT_INSIGHTS }} />
      </section>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: AFTER_PROCESS }} />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: AFTER_REST }} />
    </div>
  );
}

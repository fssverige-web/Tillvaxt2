import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

export type SupportProgram = {
  id: string;
  name: string;
  region: string;
  fundingType?: string;
  category?: string;
  description?: string;
  purpose?: string;
  period?: string;
  target?: string;
  sectors?: string;
  costs?: string;
  amount?: string;
  coFunding?: string;
  partners?: string;
  authority?: string;
  href?: string;
  applicationHref?: string;
  themes?: string[];
  access?: string;
  geography?: string;
  basicRequirements?: string[];
  applicationStatus?: string;
  applicationStatusNote?: string;
  lastChecked?: string;
  detailSections?: { title: string; paragraphs?: string[]; items?: string[]; note?: string }[];
};

export const listPrograms = createServerFn({ method: "GET" }).handler(async () => {
  // The production runtime has no .env; fall back to the public values Vite inlines at build time.
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"] || import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  const url = process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"];
  const sb = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
  const { data, error } = await sb
    .from("support_programs")
    .select("id, region, sort_order, data")
    .order("sort_order");
  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => r.data as unknown as SupportProgram);
});

const s = (max: number) => z.string().trim().max(max).optional().nullable();

const inquirySchema = z.object({
  formType: z.enum(["assessment", "contact", "callback", "calculator"]),
  page: s(200),
  company: s(200),
  name: s(150),
  email: z.string().trim().email().max(254).optional().nullable().or(z.literal("")),
  phone: s(50),
  message: s(5000),
  preferredTime: s(50),
  files: z.array(z.string().max(300)).max(20).optional(),
  extra: z.record(z.string(), z.unknown()).optional(),
});

export const submitInquiry = createServerFn({ method: "POST" })
  .validator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    if (!data.name && !data.company) throw new Error("Namn eller företag krävs");
    if (data.formType !== "callback" && !data.email) throw new Error("E-postadress krävs");
    if (data.formType === "callback" && !data.phone) throw new Error("Telefon krävs");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("inquiries")
      .insert({
        form_type: data.formType,
        page: data.page ?? null,
        company: data.company || null,
        name: data.name || null,
        email: data.email || null,
        phone: data.phone || null,
        message: data.message || null,
        preferred_time: data.preferredTime || null,
        extra: { ...(data.extra ?? {}), ...(data.files?.length ? { files: data.files } : {}) } as never,
      })
      .select("id")
      .single();
    if (error) throw new Error("Kunde inte spara förfrågan");

    // Forward the inquiry to the owner's mailbox via Resend. A mail outage must never
    // cost the visitor their confirmation, so failures are only recorded.
    const { forwardInquiry, formLabel } = await import("@/lib/notify.server");
    const fields: Record<string, string> = {
      "Formulär": formLabel(data.formType),
      "Tidpunkt": new Date().toISOString(),
      "Sida": data.page ?? "/",
    };
    if (data.company) fields["Företag"] = data.company;
    if (data.name) fields["Namn"] = data.name;
    if (data.email) fields["E-post"] = data.email;
    if (data.phone) fields["Telefon"] = data.phone;
    if (data.preferredTime) fields["Önskad tid"] = data.preferredTime;
    if (data.message) fields["Meddelande"] = data.message;
    if (data.files?.length) fields["Bilagor"] = data.files.join(", ");
    const notify = await forwardInquiry(
      fields,
      `Ny förfrågan: ${formLabel(data.formType)} – ${data.company || data.name || "okänd avsändare"}`,
    );
    if (row?.id) {
      await supabaseAdmin
        .from("inquiries")
        .update({ extra: { ...(data.extra ?? {}), ...(data.files?.length ? { files: data.files } : {}), notify } as never })
        .eq("id", row.id);
    }
    return { ok: true, notify };
  });

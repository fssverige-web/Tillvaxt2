// Server-only notification helpers.
// Every inquiry is forwarded to the owner's mailbox through Resend.
// Nothing here may be imported from browser code.

export const OWNER_EMAIL = "kontakt@tillvaxtcentrum.se";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

const FORM_LABEL: Record<string, string> = {
  assessment: "Kostnadsfri bedömning",
  contact: "Kontaktformulär",
  callback: "Begäran om uppringning",
  calculator: "Stödkalkylator",
};

export function formLabel(formType: string): string {
  return FORM_LABEL[formType] ?? formType;
}

export type NotifyResult = "sent" | "failed";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function senderAddress(): string | null {
  const domain = process.env["RESEND_EMAIL_DOMAIN"]?.trim();
  if (!domain) return null;
  // Accept either a bare domain ("tillvaxtcentrum.se") or a full address.
  const address = domain.includes("@") ? domain : `noreply@${domain}`;
  return `Tillväxtcentrum <${address}>`;
}

function renderHtml(fields: Record<string, string>, subject: string): string {
  const rows = Object.entries(fields)
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#374151;white-space:nowrap">${escapeHtml(label)}</th>` +
        `<td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#111827;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  return (
    `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5">` +
    `<h2 style="margin:0 0 16px;font-size:18px;color:#111827">${escapeHtml(subject)}</h2>` +
    `<table cellspacing="0" cellpadding="0" style="border-collapse:collapse;width:100%;max-width:640px">${rows}</table>` +
    `</div>`
  );
}

function renderText(fields: Record<string, string>): string {
  return Object.entries(fields)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}

/**
 * Forward one inquiry to the owner's mailbox.
 * Never throws: a mail outage must not stop a submission from being saved.
 */
export async function forwardInquiry(fields: Record<string, string>, subject: string): Promise<NotifyResult> {
  const apiKey = process.env["RESEND_API_KEY"];
  const from = senderAddress();
  if (!apiKey || !from) {
    console.error("[notify] RESEND_API_KEY or RESEND_EMAIL_DOMAIN is not configured");
    return "failed";
  }

  const replyTo = fields["E-post"];
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [OWNER_EMAIL],
        subject,
        html: renderHtml(fields, subject),
        text: renderText(fields),
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      console.error("[notify] Resend responded with", res.status, await res.text().catch(() => ""));
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("[notify] Resend request failed", error);
    return "failed";
  } finally {
    clearTimeout(timer);
  }
}

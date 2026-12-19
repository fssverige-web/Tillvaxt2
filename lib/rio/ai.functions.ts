import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  facts: z.string().max(12000),
  question: z.string().trim().max(1000).optional(),
  language: z.enum(["sv", "en"]).default("sv"),
});

const SYSTEM = `Du är en hjälpsam assistent i Tillväxtcentrums beräkningsverktyg för regionalt investeringsstöd.
Regler:
- Använd ENDAST fakta i underlaget (beräkningsresultat och regeluppgifter). Hitta aldrig på lagregler, stödnivåer, belopp eller procentsatser.
- Räkna aldrig om belopp själv. Beloppen kommer från en separat regelmotor.
- Förklara på enkel svenska för en företagare utan juridisk eller ekonomisk kunskap. Max cirka 180 ord.
- Om något inte framgår av underlaget, säg att det behöver kontrolleras med ansvarig myndighet.
- Påminn kort om att resultatet är preliminärt och att myndigheten fattar beslutet.
- Ingen markdown-rubrik, använd korta stycken eller punktlistor med "-".`;

export const explainCalculation = createServerFn({ method: "POST" })
  .validator((i: unknown) => schema.parse(i))
  .handler(async ({ data }) => {
    const { generateMessage, GatewayError } = await import("@lovable.dev/ai-gateway");
    const prompt = data.question
      ? `Underlag:\n${data.facts}\n\nAnvändarens fråga: ${data.question}`
      : `Underlag:\n${data.facts}\n\nFörklara resultatet: varför denna stödnivå gäller, vilka kostnader som räknats med eller inte, vilka uppgifter som saknas och vad företaget bör göra härnäst.`;
    try {
      const res = await generateMessage({
        model: "anthropic/claude-sonnet-5",
        max_tokens: 900,
        system: `${SYSTEM}\nSvarsspråk: ${data.language === "en" ? "English. Respond entirely in English, overriding the Swedish language instruction above." : "svenska"}`,
        messages: [{ role: "user", content: prompt }],
      });
      const text = res.content
        .map((c) => ("text" in c && typeof c.text === "string" ? c.text : ""))
        .join("")
        .trim();
      return { text: text || (data.language === "en" ? "No explanation could be generated right now." : "Ingen förklaring kunde tas fram just nu.") };
    } catch (e) {
      if (e instanceof GatewayError) {
        console.error("AI-förklaring misslyckades", e.code, e.ids);
        return { text: data.language === "en" ? "The AI explanation is currently unavailable. The calculation above is unaffected." : "AI-förklaringen är inte tillgänglig just nu. Beräkningen ovan påverkas inte." };
      }
      throw e;
    }
  });

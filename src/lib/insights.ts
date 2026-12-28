export type InsightSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
};

export type Insight = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  readTime: string;
  updated: string;
  sections: InsightSection[];
  note: string;
  sources: string[];
};

export const INSIGHTS: Insight[] = [
  {
    slug: "eu-stod-svenska-foretag",
    category: "Stöd & bidrag",
    title: "EU-stöd för svenska företag – vilka möjligheter finns?",
    excerpt:
      "EU-finansiering omfattar flera program med olika mål och ansökningsvägar. Hitta projektets sammanhang innan du väljer utlysning.",
    image: "/site/insights/investment.jpg",
    imageAlt: "Företagare går igenom en investering tillsammans",
    readTime: "3 min",
    updated: "2026-11-15",
    sections: [
      {
        heading: "Vad är EU-stöd?",
        paragraphs: [
          "EU-finansiering kan hanteras direkt av EU-organ eller genom nationella och regionala aktörer. Det finns ingen gemensam ansökan för alla företag. Program, utlysning och geografiskt område avgör vart du vänder dig.",
        ],
      },
      {
        heading: "Innovation och forskning",
        paragraphs: [
          "Horisont Europa omfattar forskning och innovation med möjligheter även för företag. Det är inte ett generellt stöd för alla företagskostnader. Vinnova ger vägledning och pekar på rådgivning för små och medelstora företag. Partnerkrav varierar mellan utlysningar.",
        ],
      },
      {
        heading: "Hållbarhet och energi",
        paragraphs: [
          "Projekt inom omställning kan beröras av olika EU-program. Utgå från programmets mål och kontrollera vem som kan söka och vilka kostnader som omfattas. Allmän kunskap om området innebär inte att ett stöd är öppet eller att projektet är behörigt.",
        ],
      },
      {
        heading: "Regional utveckling",
        paragraphs: [
          "Vissa EU-finansierade insatser hanteras genom regionala och nationella ansökningsvägar. Kontrollera geografiskt område, aktör och utlysning. Direkt EU-finansiering och regionala stöd har inte samma process.",
        ],
      },
      {
        heading: "Var hittar du aktuella utlysningar?",
        paragraphs: [
          "Sök i EU:s Funding & Tenders Portal för direktförvaltade program och hos nationella eller regionala aktörer för andra vägar. Läs dokument och uppdateringar. Kontrollera officiell sista ansökningsdag och eventuella etapper.",
        ],
      },
      {
        heading: "Förbered ansökningsprocessen",
        paragraphs: [
          "Beskriv projektidén och välj en utlysning med koppling till målet. Kontrollera deltagarkrav, partnerstruktur, finansiering och rapportering. Fördela ansvar tidigt och lämna tid för registrering, bilagor och granskning.",
        ],
      },
      {
        heading: "Checklista för EU-spåret",
        list: [
          "Passar projektet programmets mål?",
          "Är företaget och partners behöriga?",
          "Finns resurser för ansökan och genomförande?",
          "Är kostnader, finansiering och startregler kontrollerade?",
          "Är senaste dokument och deadline granskade?",
          "Finns en plan för rapportering?",
        ],
      },
    ],
    note: "Villkor och utlysningar varierar. Den officiella utlysningen gäller framför denna generella guide.",
    sources: ["EU – Funding & Tenders", "Vinnova – Horisont Europa"],
  },
  {
    slug: "skapa-tillvaxtplan",
    category: "Företagsutveckling",
    title: "Så skapar du en plan för företagets tillväxt",
    excerpt:
      "En tillväxtplan gör riktningen konkret. Koppla mål till kunder, kapacitet, investeringar och finansiering och följ upp utfallet.",
    image: "/site/insights/budget.jpg",
    imageAlt: "Budget och tillväxtplan på ett skrivbord",
    readTime: "3 min",
    updated: "2026-11-15",
    sections: [
      {
        heading: "Kartlägg nuläget",
        paragraphs: [
          "Beskriv kunder, erbjudande, marknad och konkurrenter. Granska ekonomi, arbetsbelastning och kapacitet. Kombinera siffror med kunders och medarbetares erfarenheter. Identifiera styrkor och begränsningar.",
        ],
      },
      {
        heading: "Identifiera utvecklingsområden",
        paragraphs: [
          "Prioritera ett fåtal områden med tydlig affärsnytta: försäljning, produktivitet, kompetens eller ett nytt erbjudande. Förklara varför dessa kommer först och vad ni avstår från tills vidare.",
        ],
      },
      {
        heading: "Sätt tydliga mål",
        paragraphs: [
          "Skriv mål, ansvarig och mätetal utifrån nuläget. Skilj aktivitetsmål som kundmöten från resultatmål som intäkter och förklara sambandet. Bestäm när ni ska utvärdera.",
        ],
      },
      {
        heading: "Planera investeringar",
        paragraphs: [
          "Lista utrustning, tid, kompetens och rörelsekapital som behövs. Bedöm beroenden och resursbegränsningar. Undvik att starta alla aktiviteter samtidigt.",
        ],
      },
      {
        heading: "Analysera finansieringsbehov",
        paragraphs: [
          "Beräkna kostnad och kassaflöde. Identifiera egna medel, lån eller möjliga stöd utan att behandla obeviljade bidrag som säkra. Pröva också hur planen fungerar utan stöd.",
        ],
      },
      {
        heading: "Arbetsmall och tidsplan",
        ordered: true,
        list: [
          "Nuläge och viktigaste utmaning.",
          "Prioriterat utvecklingsområde.",
          "Mål och mätetal.",
          "Aktivitet och ansvarig.",
          "Budget och finansiering.",
          "Milstolpe och uppföljningsdatum.",
          "Risk, åtgärd och alternativ plan.",
        ],
      },
      {
        heading: "Följ upp resultaten",
        paragraphs: [
          "Bestäm hur ofta planen följs upp och vem som samlar underlag. Jämför plan med utfall och diskutera orsaker, inte bara siffror. Revidera prioriteringar när marknad eller förutsättningar ändras.",
        ],
      },
    ],
    note: "Tillväxtplanen är en arbetsmall och redaktionell sammanställning, inte ett standardiserat myndighetskrav.",
    sources: ["Verksamt – företagspresentation", "Verksamt – finansiering"],
  },
  {
    slug: "finansiera-foretagsinvestering",
    category: "Investering & expansion",
    title: "Så finansierar du en större företagsinvestering",
    excerpt:
      "En investering behöver affärsnytta och en hållbar finansieringsplan. Pröva alternativ, kassaflöde och risk innan beslut.",
    image: "/site/insights/investment.jpg",
    imageAlt: "Investeringsunderlag och kalkyl",
    readTime: "3 min",
    updated: "2026-11-15",
    sections: [
      {
        heading: "Börja med affärsnyttan",
        paragraphs: [
          "Beskriv problemet investeringen löser och jämför med att fortsätta som idag, hyra eller köpa en mindre lösning. Räkna med installation, utbildning, drift och underhåll, inte bara inköpspriset.",
        ],
      },
      {
        heading: "Egen finansiering",
        paragraphs: [
          "Egna medel minskar skuldsättning men binder likviditet. Kontrollera att företaget även klarar löpande utgifter och oväntade kostnader under genomförandet.",
        ],
      },
      {
        heading: "Banklån och leasing",
        paragraphs: [
          "Lån fördelar betalningar över tid och kan kräva säkerheter. Leasing kan passa viss utrustning men jämför total kostnad, bindningstid och avslutsvillkor. Bedöm alternativen med företagets rådgivare.",
        ],
      },
      {
        heading: "Offentliga och regionala stöd",
        paragraphs: [
          "Regionalt investeringsstöd kan delfinansiera vissa investeringar i stödberättigade områden. Kontrollera företag, kostnader och plats hos regionen eller Tillväxtverket. Utgå inte från att en viss procentsats gäller ert företag.",
        ],
      },
      {
        heading: "EU-finansiering",
        paragraphs: [
          "EU-program kan vara relevanta när projektet passar exempelvis innovation eller regional utveckling. Det är inte allmän ersättning för vanliga inköp. Kontrollera utlysningens mål, partnerkrav och finansiering separat.",
        ],
      },
      {
        heading: "Gör en investeringskalkyl",
        paragraphs: [
          "Beräkna årliga inbetalningar eller besparingar minus tillkommande utbetalningar. Enkel återbetalningstid är grundinvesteringen dividerad med positivt årligt netto. Metoden bortser från ränta och betalningstidpunkter och ersätter inte en fullständig kalkyl. Gör också ett försiktigt scenario med lägre intäkter och högre kostnader.",
        ],
      },
      {
        heading: "Checklista före beslut",
        list: [
          "Kontrollera startregler innan beställning.",
          "Säkerställ finansiering även utan bidrag.",
          "Planera likviditet under genomförandet.",
          "Testa alternativa scenarier.",
          "Utse ansvarig och planera uppföljning.",
        ],
      },
    ],
    note: "Räkna inte ett obeviljat stöd som säker finansiering.",
    sources: ["Verksamt – finansiering", "Tillväxtverket – regionalt investeringsstöd"],
  },
  {
    slug: "10-misstag-bidragsansokningar",
    category: "Ansökan & finansiering",
    title: "10 vanliga misstag vid bidragsansökningar",
    excerpt:
      "Många problem går att förebygga med tidig planering och en noggrann slutkontroll. Här är tio fallgropar och hur du undviker dem.",
    image: "/site/insights/planning.jpg",
    imageAlt: "Företagare och rådgivare planerar tillsammans",
    readTime: "3 min",
    updated: "2026-11-15",
    sections: [
      { heading: "1. Otydlig projektbeskrivning", paragraphs: ["Beskriv vad som ska göras, varför, av vem och med vilket resultat. Be en utomstående återberätta projektet efter läsning."] },
      { heading: "2. Bristfällig budget", paragraphs: ["Stäm av beräkningar, offerter och kostnadsslag. Budgeten ska motsvara aktiviteterna. Dokumentera antaganden."] },
      { heading: "3. Ofullständiga underlag", paragraphs: ["Kontrollera bilagelista, rätt versioner, underskrifter och fullmakter. Fel mall kan orsaka kompletteringar."] },
      { heading: "4. Missade villkor", paragraphs: ["Kontrollera målgrupp, geografi, kostnader och programsyfte. Läs den aktuella utlysningen före inlämning."] },
      { heading: "5. För sen planering", paragraphs: ["Avsätt tid för offerter, finansiering och partneruppgifter. Arbeta bakåt från officiell deadline när sådan finns."] },
      {
        heading: "6. Investeringen startas för tidigt",
        paragraphs: [
          "Kontrollera regler innan ni beställer, köper eller binder er till arbete. Region Västernorrland anger för sitt regionala investeringsstöd att inget får vara beställt eller köpt före ansökan. Detta betyder inte att alla program kräver att man väntar på beslut; kontrollera det aktuella stödet.",
        ],
      },
      { heading: "7. Orealistisk tidsplan", paragraphs: ["Räkna med leveranstider, tillstånd och interna resurser. Visa beroenden och ha en plan för förseningar."] },
      { heading: "8. Svag koppling mellan kostnad och mål", paragraphs: ["Varje budgetpost ska ha en roll i genomförandet. Förklara varför kostnaden behövs och vilket resultat den bidrar till."] },
      { heading: "9. Bristande dokumentation", paragraphs: ["Spara ansökan, kvitto, beslut, offerter och korrespondens samlat. Planera hur kostnader och resultat ska redovisas."] },
      { heading: "10. Kompletteringar följs inte upp", paragraphs: ["Utse en person som bevakar meddelanden och svarstider. Säkerställ slutlig registrering och dokumentera ändringar."] },
    ],
    note: "Startregler är programspecifika. Be ansvarig myndighet klargöra vad som gäller innan företaget gör bindande åtaganden.",
    sources: ["Vinnova – ansökan", "Region Västernorrland – startregler"],
  },
  {
    slug: "framgangsrik-bidragsansokan",
    category: "Ansökan & finansiering",
    title: "Så skriver du en framgångsrik bidragsansökan",
    excerpt:
      "En genomarbetad ansökan gör projektet lätt att förstå och bedöma. Knyt ihop behov, mål, aktiviteter och budget.",
    image: "/site/insights/budget.jpg",
    imageAlt: "Underlag och budget inför en bidragsansökan",
    readTime: "3 min",
    updated: "2026-11-15",
    sections: [
      {
        heading: "Utgå från utlysningen",
        paragraphs: [
          "Läs syfte, bedömningskriterier, sökandekrav och begärda bilagor innan du börjar skriva. Gör en kravlista och utse ansvariga. Processen kan skilja sig mellan olika erbjudanden, även hos samma myndighet.",
        ],
      },
      {
        heading: "Beskriv företagets nuläge",
        paragraphs: [
          "Förklara vad företaget gör, vilka kunder ni har och vilket konkret behov projektet möter. Använd underlag, inte allmänna påståenden. Beskriv vad som händer utan investeringen och vilka alternativ ni har övervägt.",
        ],
      },
      {
        heading: "Formulera mål och genomförande",
        paragraphs: [
          "Sätt ett tydligt mål med ett sätt att följa upp resultatet. Dela upp arbetet i aktiviteter, ansvar och milstolpar. Visa varför aktiviteterna behövs och hur de leder till målet. Skilj leveranser från långsiktig affärsnytta.",
        ],
      },
      {
        heading: "Skapa en realistisk budget",
        paragraphs: [
          "Koppla varje kostnad till en aktivitet. Dokumentera belopp med offerter eller rimliga arbetsinsatser. Kontrollera regler för kostnadsslag, moms och egen finansiering. Lägg inte in kostnader enbart för att höja ansökningsbeloppet.",
        ],
      },
      {
        heading: "Beskriv förväntade resultat",
        paragraphs: [
          "Förklara vad ni ska mäta och när. Använd realistiska antaganden och beskriv risker samt hur de hanteras. Visa kopplingen mellan projektet och utlysningens syfte.",
        ],
      },
      {
        heading: "Checklista före inlämning",
        list: [
          "Alla krav och frågor är besvarade.",
          "Projektbeskrivning, budget och tidsplan stämmer överens.",
          "Partners har godkänt uppgifterna.",
          "Rätt mallar och begärda bilagor används.",
          "Ansökan är inskickad och kvittot är sparat.",
          "En person bevakar kompletteringar.",
        ],
      },
      {
        heading: "Vanliga misstag att undvika",
        paragraphs: [
          "Undvik otydliga mål, ofullständiga bilagor och en budget utan koppling till aktiviteter. Vinnova anger exempelvis att en ansökan som öppnas för redigering måste markeras klar igen; det är ett krav i deras system, inte en universell regel.",
        ],
      },
    ],
    note: "Tydlighet och fullständighet garanterar inte att stöd beviljas.",
    sources: ["Vinnova – ansökningsvägledning"],
  },
];

export function getInsight(slug: string) {
  return INSIGHTS.find((i) => i.slug === slug);
}

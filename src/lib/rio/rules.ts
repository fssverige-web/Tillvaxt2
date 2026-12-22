/**
 * Regelunderlag för regionalt investeringsstöd.
 * Uppdatera värdena här när reglerna ändras – beräkningsmotorn läser allt härifrån.
 */
export type Area = 1 | 2 | 3;
export type Size = "small" | "medium" | "large";

export const RULES = {
  lastChecked: "2026-11-05",
  validUntil: "2027-12-31",
  /** Högsta stödnivå (andel av stödberättigande kostnader) per stödområde och företagsstorlek. */
  rates: {
    1: { small: 0.4, medium: 0.3, large: 0.2 },
    2: { small: 0.35, medium: 0.25, large: 0.15 },
    3: { small: 0.3, medium: 0.2, large: 0.1 },
  } as Record<Area, Record<Size, number>>,
  /** Växelkurs som används för EU:s gränsvärden i euro. Ungefärlig – kontrollera vid ansökan. */
  eurSek: 11.0,
  /** EU:s SME-definition (rekommendation 2003/361/EG), belopp i euro. */
  sme: {
    small: { staff: 50, turnover: 10_000_000, balance: 10_000_000 },
    medium: { staff: 250, turnover: 50_000_000, balance: 43_000_000 },
  },
  /** Stora investeringsprojekt: stödberättigande kostnader över 50 MEUR får nedtrappad stödnivå. */
  largeProject: { firstTierEur: 50_000_000, secondTierEur: 100_000_000 },
  /** Immateriella tillgångar får för stora företag utgöra högst denna andel av de stödberättigande kostnaderna. */
  largeIntangibleCap: 0.5,
  minAidSek: 50_000,
  /** Över denna totala investering hanteras ansökan normalt av Tillväxtverket i stället för regionen. */
  tillvaxtverketThresholdSek: 25_000_000,
  sources: [
    { name: "Förordning (1999:1382) om stödområden, lydelse SFS 2024:303", href: "https://www.laglig.se/lagar/andringar/lag-om-andring-i-forordningen-om-stodomraden-for-vissa-regionala-foretagsstod-2024-303" },
    { name: "Förordning (2022:1467) om statligt stöd till regionala investeringar", href: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-20221467-om-statligt-stod-till_sfs-2022-1467/" },
    { name: "Tillväxtverket – regionalt investeringsstöd", href: "https://tillvaxtverket.se" },
    { name: "EU-kommissionen – regionalstöd", href: "https://competition-policy.ec.europa.eu/state-aid/legislation/modernisation/regional-aid_en" },
  ],
};

/** Kommuner i stödområde enligt bilagan till förordning (1999:1382), lydelse SFS 2024:303. */
export const AREA_BY_KOMMUN: Record<string, Area> = {};
const add = (area: Area, list: string) => list.split(",").forEach((k) => (AREA_BY_KOMMUN[k.trim()] = area));
add(1, "Arjeplog,Arvidsjaur,Boden,Gällivare,Haparanda,Jokkmokk,Kalix,Kiruna,Pajala,Älvsbyn,Överkalix,Övertorneå,Bjurholm,Dorotea,Lycksele,Malå,Norsjö,Sorsele,Storuman,Vilhelmina,Vindeln,Åsele,Sollefteå,Ånge,Berg,Bräcke,Härjedalen,Krokom,Ragunda,Strömsund,Åre,Östersund,Ljusdal,Malung-Sälen,Mora,Orsa,Vansbro,Älvdalen,Torsby");
add(2, "Piteå,Luleå,Nordmaling,Robertsfors,Skellefteå,Vännäs,Umeå,Härnösand,Kramfors,Timrå,Örnsköldsvik,Sundsvall,Bollnäs,Hudiksvall,Nordanstig,Ockelbo,Ovanåker,Söderhamn,Avesta,Gagnef,Hedemora,Leksand,Ludvika,Rättvik,Smedjebacken,Säter,Borlänge,Falun,Arvika,Eda,Filipstad,Hagfors,Munkfors,Storfors,Sunne,Säffle,Årjäng,Bengtsfors,Dals-Ed,Färgelanda,Mellerud,Åmål");
add(3, "Hofors,Sandviken,Fagersta,Norberg,Skinnskatteberg,Degerfors,Hallsberg,Hällefors,Laxå,Lindesberg,Ljusnarsberg,Forshaga,Grums,Kil,Kristinehamn,Flen,Katrineholm,Vingåker,Boxholm,Finspång,Kinda,Motala,Valdemarsvik,Ydre,Åtvidaberg,Ödeshög,Aneby,Nässjö,Tranås,Gullspång,Karlsborg,Munkedal,Tanum,Tibro,Töreboda,Gotland,Emmaboda,Hultsfred,Högsby,Oskarshamn,Torsås,Västervik,Lessebo,Markaryd,Tingsryd,Uppvidinge,Karlshamn,Olofström,Ronneby,Bromölla,Hässleholm,Osby,Perstorp,Östra Göinge");

/** Kommuner där vissa DeSO-områden (delar av tätorten) är undantagna från stödområdet. */
export const DESO_EXCEPTION_KOMMUNER = ["Luleå", "Umeå", "Sundsvall", "Borlänge", "Falun"];

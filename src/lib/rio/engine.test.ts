import { describe, expect, it } from "vitest";
import { calculate, companySize, checkArea, EMPTY_ANSWERS, type Answers } from "./engine";
import kommuner from "./kommuner.json";

const base = (o: Partial<Answers>): Answers => ({
  ...EMPTY_ANSWERS,
  kommun: "Kiruna", address: "Gruvvägen 1", staff: 10, turnoverMsek: 20, balanceMsek: 15,
  types: ["machines"], costs: { machines: 2_000_000 }, newJobs: 2, ...o,
});

describe("stödområde", () => {
  it("Kiruna är område 1, Ödeshög område 3, Stockholm utanför", () => {
    expect(checkArea("Kiruna", "unknown", kommuner).area).toBe(1);
    expect(checkArea("Ödeshög kommun", "unknown", kommuner).area).toBe(3);
    expect(checkArea("Stockholm", "unknown", kommuner).status).toBe("out");
  });
  it("Umeå är osäkert tills adressen ligger utanför tätorten", () => {
    expect(checkArea("Umeå", "unknown", kommuner).status).toBe("uncertain");
    expect(checkArea("Umeå", "no", kommuner).status).toBe("in");
  });
});

describe("företagsstorlek", () => {
  it("10 anställda, 20 Mkr omsättning är litet", () => {
    expect(companySize(base({})).size).toBe("small");
  });
  it("koncernens siffror används vid ägarrelationer", () => {
    expect(companySize(base({ inGroup: "yes", groupStaff: 300, groupTurnoverMsek: 900, groupBalanceMsek: 900 })).size).toBe("large");
  });
});

describe("beräkning", () => {
  it("litet företag i område 1: 40 % av 2 000 000 = 800 000", () => {
    const r = calculate(base({}), kommuner);
    expect(r.rate).toBe(0.4);
    expect(r.aid).toBe(800_000);
  });
  it("medelstort i område 2: 25 %", () => {
    const r = calculate(base({ kommun: "Piteå", staff: 100, turnoverMsek: 200, balanceMsek: 200 }), kommuner);
    expect(r.rate).toBe(0.25);
    expect(r.aid).toBe(500_000);
  });
  it("mark räknas inte som stödberättigande", () => {
    const r = calculate(base({ types: ["machines", "land"], costs: { machines: 1_000_000, land: 500_000 } }), kommuner);
    expect(r.eligibleCosts).toBe(1_000_000);
    expect(r.aid).toBe(400_000);
  });
  it("påbörjad investering blockerar", () => {
    expect(calculate(base({ started: "yes" }), kommuner).status).toBe("blocked");
  });
  it("annat offentligt stöd räknas av", () => {
    expect(calculate(base({ otherAid: "yes", otherAidSek: 100_000 }), kommuner).aid).toBe(700_000);
  });
  it("utanför stödområde ger inget belopp", () => {
    const r = calculate(base({ kommun: "Stockholm" }), kommuner);
    expect(r.aid).toBeNull();
    expect(r.status).toBe("blocked");
  });
});

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import programs from "@/lib/programs.json";
import { SupportSelector } from "@/components/SupportSelector";

type Program = { region: string; name: string };
const euNames = (programs as Program[]).filter((p) => p.region === "EU-stöd").map((p) => p.name);

// The owner listed exactly these EU grants; nothing else may appear in the guide.
const REQUESTED_EU = [
  "Cascade Funding",
  "EU SME Fund",
  "Interreg",
  "Eurostars",
  "LIFE",
  "Innovation Fund",
  "Horizon Europe och EIC Accelerator",
];

afterEach(() => cleanup());

describe("Stödguiden EU list", () => {
  it("shows exactly the seven EU grants the owner asked for", () => {
    expect(euNames).toEqual(REQUESTED_EU);
  });
});

describe("Stödguiden controls", () => {
  it("offers no search field, authority filter or category filter", () => {
    render(<SupportSelector />);
    expect(screen.queryByRole("searchbox")).toBeNull();
    expect(screen.queryByLabelText("Ansvarig myndighet")).toBeNull();
    expect(screen.queryByLabelText("Kategori")).toBeNull();
    expect(screen.queryByText("Ansvarig myndighet")).toBeNull();
    expect(screen.queryByText("Kategori")).toBeNull();
  });

  it("says the guide shows the grants Tillväxtcentrum handles", () => {
    render(<SupportSelector />);
    expect(screen.getByText("Stödguiden visar de stöd som Tillväxtcentrum hanterar.")).toBeTruthy();
  });
});

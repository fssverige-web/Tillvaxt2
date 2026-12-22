import { describe, expect, it } from "vitest";
import { languageCookie, readLanguage } from "./language";

describe("Language selection and consent", () => {
  it("keeps English selected across pages in the current visit", () => {
    const storage = { getItem: (key: string) => key === "tc_language" ? "en" : null };
    expect(readLanguage(storage, "")).toBe("en");
  });
  it("does not store a persistent language cookie with necessary-only consent", () => {
    expect(languageCookie("en", "tc_cookie_consent=necessary")).toBeNull();
  });
  it("allows a persistent language choice only after accepting all cookies", () => {
    expect(languageCookie("en", "tc_cookie_consent=all")).toBe("tc_language=en; max-age=31536000; path=/; SameSite=Lax");
  });
});
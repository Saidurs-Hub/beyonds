import { describe, expect, it } from "vitest";
import { shouldUseSolidHeader } from "./siteHeader";

describe("solid site header", () => {
  it("stays transparent at and above 24px of scroll", () => {
    expect(shouldUseSolidHeader(0)).toBe(false);
    expect(shouldUseSolidHeader(24)).toBe(false);
  });

  it("becomes solid after 24px of scroll", () => {
    expect(shouldUseSolidHeader(25)).toBe(true);
  });
});

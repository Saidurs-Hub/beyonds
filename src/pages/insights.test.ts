import { describe, expect, it } from "vitest";
import { insightsTabFor, tabs } from "./Insights";
import { serviceProgramLink } from "./Services";

describe("Insights tab order", () => {
  it("puts Research first and Blog second", () => {
    expect(tabs.map((tab) => tab.id)).toEqual(["research", "blog"]);
    expect(tabs.map((tab) => tab.label)).toEqual(["Research", "Blog"]);
  });
});

describe("Insights default tab", () => {
  it("opens Research when the URL has no tab query", () => {
    expect(insightsTabFor(null)).toBe("research");
  });

  it("opens the tab named by the query", () => {
    expect(insightsTabFor("research")).toBe("research");
    expect(insightsTabFor("blog")).toBe("blog");
  });

  it("falls back to Research for an unknown value", () => {
    expect(insightsTabFor("nonsense")).toBe("research");
    expect(insightsTabFor("")).toBe("research");
  });
});

describe("Services research links land on the Research tab", () => {
  const studies = [
    "Access to Finance Landscape and Inclusive Development (AFLID)",
    "RMG & Textile Sector Challenge Fund",
    "Ecosystem Mapping & Study",
  ];

  it.each(studies)("%s resolves to the Research tab", (name) => {
    const href = serviceProgramLink(name);
    expect(href).toBe("/insights?tab=research");
    const url = new URL(href as string, "http://localhost");
    expect(insightsTabFor(url.searchParams.get("tab"))).toBe("research");
  });
});

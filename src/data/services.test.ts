import { describe, expect, it } from "vitest";
import { services, serviceProgramLink } from "../pages/Services";

describe("Services program destinations", () => {
  it("keeps OCIF at its approved external destination", () => {
    expect(serviceProgramLink("Orange Corners Innovation Fund (OCIF)")).toBe("https://www.orangecorners.com/more-than-incubation/orange-corners-innovation-fund-ocif/");
  });
  it("keeps NAVA at /nava", () => {
    expect(serviceProgramLink("NAVA Capital Network")).toBe("/nava");
  });
  it.each(["Climate Innovation Fund (CIF)", "Biniyog Briddhi (BB)", "Transform", "BSV"])("opens %s in a dialog instead of navigating", (name) => {
    expect(serviceProgramLink(name)).toBeNull();
  });
  it.each(["Access to Finance Landscape and Inclusive Development (AFLID)", "RMG & Textile Sector Challenge Fund", "Ecosystem Mapping & Study"])("links %s to the Research tab", (name) => {
    expect(serviceProgramLink(name)).toBe("/insights?tab=research");
  });
});

describe("Services figures", () => {
  it("preserves the acceleration figures and labels", () => {
    expect(services[0].stats).toEqual([
      { value: "$3.8mn+", label: "Largest accelerator in Bangladesh" },
      { value: "1,700+", label: "Jobs created" },
      { value: "73", label: "Companies financed" },
    ]);
  });
  it("preserves the investment figures and labels", () => {
    expect(services[1].stats).toEqual([
      { value: "$200K", label: "Sponsor fund mandate" },
      { value: "$2.5mn", label: "Commitments raised" },
      { value: "$500K", label: "Deployed to startups" },
    ]);
  });
  it("has no invented knowledge figures", () => {
    expect(services[2].stats).toEqual([]);
  });
});
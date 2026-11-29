import { describe, expect, it } from "vitest";
import { statParts } from "./ServicesNew";

describe("Services draft stats", () => {
  it.each([
    ["12,000+", 12000, "", "+", 0, true],
    ["$350K+", 350, "$", "K+", 0, false],
    ["15", 15, "", "", 0, false],
    ["$3.8mn+", 3.8, "$", "mn+", 1, false],
    ["1,700+", 1700, "", "+", 0, true],
    ["73", 73, "", "", 0, false],
    ["$200K", 200, "$", "K", 0, false],
    ["$2.5mn", 2.5, "$", "mn", 1, false],
    ["$500K", 500, "$", "K", 0, false],
  ])("counts %s to its exact numeric value while preserving units", (value, target, prefix, suffix, decimals, thousands) => {
    expect(statParts(String(value))).toEqual({ target, prefix, suffix, decimals, thousands });
  });
});

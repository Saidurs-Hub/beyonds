import { expect, it } from "vitest";
import { navaInvestmentOptions } from "./navaInvestmentOptions";
import { navaDealsSample } from "./navaDealsSample";
it("individual tickets are USD 25000 to 50000", () => {
 expect(navaInvestmentOptions[0].minimumTicket).toBe(25000); expect(navaInvestmentOptions[0].maximumTicket).toBe(50000);
});
it("individuals have one seat per deal", () => expect(navaInvestmentOptions[0].maximumSeats).toBe(1));
it("institutions have at most three seats per deal", () => expect(navaInvestmentOptions[1].maximumSeats).toBe(3));
it("institution ticket size is not confirmed", () => {
 expect(navaInvestmentOptions[1].minimumTicket).toBeNull(); expect(navaInvestmentOptions[1].maximumTicket).toBeNull();
});
it("shows two raising samples and one upcoming sample", () => {
 expect(navaDealsSample.filter(d=>d.status==="Raising now")).toHaveLength(2);
 expect(navaDealsSample.filter(d=>d.status==="Upcoming")).toHaveLength(1);
});

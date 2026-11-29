import { describe, expect, it } from "vitest";
import { investmentFormSchema, investmentInquiryPayload } from "./servicesNewForms";

const values = { form_type: "syndicate" as const, investor_type: "Individual" as const, name: "Test Investor", email: "investor@example.com", phone: "+880 1700000000", organization: "", message: "Draft enquiry validation." };
describe("Services draft investment forms", () => {
  it("preserves syndicate form type and Individual selection in the existing submission mechanism", () => {
    const payload = investmentInquiryPayload(values);
    expect(payload.form_type).toBe("syndicate");
    expect(payload.investor_type).toBe("Individual");
    expect(payload.inquiryType).toBe("Investment");
    expect(payload.message).toContain("Form type: syndicate\nInvestor type: Individual\nPhone: +880 1700000000");
  });
  it("requires organisation only for Institution syndicate applications", () => {
    expect(investmentFormSchema.safeParse({ ...values, investor_type: "Institution" }).success).toBe(false);
    expect(investmentFormSchema.safeParse({ ...values, investor_type: "Institution", organization: "Test Institution" }).success).toBe(true);
    expect(investmentFormSchema.safeParse({ ...values, form_type: "fund" }).success).toBe(true);
  });
  it("stores fund form type without a syndicate investor type", () => {
    const payload = investmentInquiryPayload({ ...values, form_type: "fund" });
    expect(payload.form_type).toBe("fund");
    expect(payload).not.toHaveProperty("investor_type");
    expect(payload.message).toContain("Form type: fund\nPhone:");
  });
  it("rejects invalid email, phone and empty required fields", () => {
    for (const field of ["name", "email", "phone", "message"]) expect(investmentFormSchema.safeParse({ ...values, [field]: "" }).success).toBe(false);
    expect(investmentFormSchema.safeParse({ ...values, email: "not-an-email" }).success).toBe(false);
    expect(investmentFormSchema.safeParse({ ...values, phone: "<script>" }).success).toBe(false);
  });
  it("keeps the enriched message within the existing server's 4000-character limit", () => {
    expect(investmentInquiryPayload({ ...values, message: "x".repeat(3500) }).message.length).toBeLessThanOrEqual(4000);
    expect(investmentFormSchema.safeParse({ ...values, message: "x".repeat(3501) }).success).toBe(false);
  });
});

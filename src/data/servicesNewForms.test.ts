import { describe, expect, it } from "vitest";
import { investmentFormSchema, investmentInquiryPayload } from "./servicesNewForms";
const valid = { form_type:"syndicate" as const, investor_type:"Individual" as const, name:"Preview validation", email:"validation@example.com", phone:"+880 1700000000", organization:"", message:"Validation only, never submitted." };
describe("NAVA investment validation", () => {
 it("requires organisation for Institution only", () => {
   expect(investmentFormSchema.safeParse({...valid, investor_type:"Institution"}).success).toBe(false);
   expect(investmentFormSchema.safeParse({...valid, investor_type:"Institution",organization:"Organisation"}).success).toBe(true);
 });
 it("allows Individual with no organisation", () => expect(investmentFormSchema.safeParse(valid).success).toBe(true));
 it("allows fund enquiry with no organisation", () => expect(investmentFormSchema.safeParse({...valid,form_type:"fund"}).success).toBe(true));
 it("rejects missing required fields", () => expect(investmentFormSchema.safeParse({...valid,name:"",email:"wrong",phone:"",message:""}).success).toBe(false));
 it("uses syndicate form type and selected investor type", () => {
  const payload=investmentInquiryPayload({...valid,investor_type:"Institution",organization:"Organisation"});
  expect(payload.form_type).toBe("syndicate"); expect(payload.investor_type).toBe("Institution");
  expect(payload.message).toContain("Investor type: Institution"); expect(payload.message).toContain("Phone: +880 1700000000");
 });
 it("uses fund form type without investor metadata", () => {
  const payload=investmentInquiryPayload({...valid,form_type:"fund"});
  expect(payload.form_type).toBe("fund"); expect(payload).not.toHaveProperty("investor_type");
 });
});

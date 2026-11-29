import { z } from "zod";

export const investmentFormSchema = z.object({
  form_type: z.enum(["syndicate", "fund"]),
  name: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30).regex(/^[+\d ()\-]+$/, "Enter a valid phone number"),
  investor_type: z.enum(["Individual", "Institution"]),
  organization: z.string().trim().max(150),
  message: z.string().trim().min(1, "Message is required").max(3500, "Message must be under 3500 characters"),
}).superRefine((value, ctx) => {
  if (value.form_type === "syndicate" && value.investor_type === "Institution" && !value.organization) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["organization"], message: "Organisation is required for an institution" });
  }
});

export type InvestmentFormValues = z.infer<typeof investmentFormSchema>;

// The existing Contact handler stores name, email, organization, inquiryType and message.
// Include new draft fields in the message as well as the request, without changing that handler.
export const investmentInquiryPayload = (values: InvestmentFormValues) => {
  const data = investmentFormSchema.parse(values);
  return {
    name: data.name,
    email: data.email,
    organization: data.form_type === "syndicate" && data.investor_type === "Individual" ? "" : data.organization,
    inquiryType: "Investment",
    form_type: data.form_type,
    ...(data.form_type === "syndicate" ? { investor_type: data.investor_type } : {}),
    message: [`Form type: ${data.form_type}`, ...(data.form_type === "syndicate" ? [`Investor type: ${data.investor_type}`] : []), `Phone: ${data.phone}`, "", data.message].join("\n"),
  };
};

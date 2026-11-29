import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { investmentFormSchema, investmentInquiryPayload, type InvestmentFormValues } from "@/data/servicesNewForms";

const ServicesNewForm = ({ formType, investorType }: { formType: "syndicate" | "fund"; investorType: "Individual" | "Institution" }) => {
  const [values, setValues] = useState<InvestmentFormValues>({ form_type: formType, investor_type: investorType, name: "", email: "", phone: "", organization: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof InvestmentFormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [failure, setFailure] = useState("");
  const setField = (key: keyof InvestmentFormValues, value: string) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    const parsed = investmentFormSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<keyof InvestmentFormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof InvestmentFormValues;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const currentForm = event.currentTarget;
      requestAnimationFrame(() => {
        currentForm.closest('[role="dialog"]')?.scrollTo({ top: 0 });
        currentForm.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus({ preventScroll: true });
      });
      return;
    }
    setSubmitting(true);
    setFailure("");
    try {
      const { data, error } = await supabase.functions.invoke("submit-inquiry", { body: investmentInquiryPayload(parsed.data) });
      if (error || data?.error || data?.ok !== true) throw new Error("Submission failed");
      setSubmitted(true);
    } catch {
      setFailure("Your message could not be sent. Please try again or contact reach@beyonds.ventures.");
    } finally {
      setSubmitting(false);
    }
  };
  if (submitted) return <div role="status" className="space-y-4 py-8"><CheckCircle2 className="h-10 w-10 text-service-lavender" aria-hidden="true" /><p className="text-lg text-service-paper">Thank you, your message has been sent.</p><p className="text-sm text-service-lavender">We will get back to you shortly.</p></div>;
  const field = (key: "name" | "email" | "phone" | "organization", label: string, type = "text", maxLength = 100) => <div className="space-y-2"><Label htmlFor={`nava-form-${key}`}>{label}</Label><Input id={`nava-form-${key}`} name={key} type={type} maxLength={maxLength} value={values[key]} onChange={(event) => setField(key, event.target.value)} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `nava-form-${key}-error` : undefined} className="nava-form-field" />{errors[key] && <p id={`nava-form-${key}-error`} className="text-xs text-service-paper">{errors[key]}</p>}</div>;
  return <form onSubmit={submit} noValidate className="space-y-5">
    <input type="hidden" name="form_type" value={values.form_type} />
    <div className="grid gap-5 sm:grid-cols-2">{field("name", "Full name")}{field("email", "Email", "email", 255)}</div>
    {field("phone", "Phone", "tel", 30)}
    {formType === "syndicate" && <div className="space-y-2"><Label htmlFor="nava-form-investor-type">Investor type</Label><Select name="investor_type" value={values.investor_type} onValueChange={(value) => setField("investor_type", value)}><SelectTrigger id="nava-form-investor-type" className="nava-form-field"><SelectValue /></SelectTrigger><SelectContent className="nava-dialog"><SelectItem value="Individual">Individual</SelectItem><SelectItem value="Institution">Institution</SelectItem></SelectContent></Select></div>}
    {(formType === "fund" || values.investor_type === "Institution") && field("organization", formType === "fund" ? "Organisation (optional)" : "Organisation", "text", 150)}
    <div className="space-y-2"><Label htmlFor="nava-form-message">Message</Label><Textarea id="nava-form-message" name="message" rows={4} maxLength={3500} value={values.message} onChange={(event) => setField("message", event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "nava-form-message-error" : undefined} className="nava-form-field" />{errors.message && <p id="nava-form-message-error" className="text-xs text-service-paper">{errors.message}</p>}</div>
    {failure && <p role="alert" className="text-sm text-service-paper">{failure}</p>}
    <Button type="submit" disabled={submitting} className="nava-form-action w-full">{submitting && <Loader2 className="animate-spin" aria-hidden="true" />}{submitting ? "Sending" : "Send enquiry"}</Button>
  </form>;
};

export default ServicesNewForm;

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import { easeOutCubic, prefersReducedMotion } from "@/components/statCount";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import bsvLogo from "@/assets/bsv-logo-nav.png";
import { navaInvestmentOptions } from "@/data/navaInvestmentOptions";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import ServicesNewForm from "@/components/ServicesNewForm";
import useNavaMetadata from "@/hooks/useNavaMetadata";
import { navaDealsSample, type NavaSampleDeal } from "@/data/navaDealsSample";
import "./nava.css";

// All page copy is isolated here. Deals and investment options have their own replaceable data.
const content = {
  hero: { title: "NAVA Capital Network", tagline: "Ignite the missing middle.", description: "NAVA brings investors together around vetted early-stage businesses in Bangladesh, with shared diligence, careful monitoring and real support for founders." },
  whyIntro: "Vetted businesses, shared diligence and a curated network of investors and founders.",
  protectionIntro: "Screening, shared diligence and fixed-calendar monitoring support every investment.",
  labels: { invest: "Invest", fundraise: "Fundraise", investHeading: "Invest with us", backedBy: "Backed by", email: "reach@beyonds.ventures", company: "Company", sector: "Sector", raising: "Raising", instrument: "Instrument", brief: "View deal brief", sample: "Sample deal, replace with real deal" },
  why: [
    { title: "Reach the missing middle", text: "Businesses that need USD 50,000 to 500,000 are often too small for funds and too big for informal lending." },
    { title: "Vetted, not crowded", text: "Every deal is screened before it reaches you." },
    { title: "Mentorship and access", text: "A curated network of investors and founders comes with every deal." },
    { title: "Capital with purpose", text: "Financing that helps businesses grow and create jobs." },
  ],
  figures: [
    { value: "USD 50k to 500k", label: "The missing middle we finance" },
    { value: "90 days", label: "From qualified deal to capital deployed" },
    { value: "6 to 36 months", label: "Typical debt tenures" },
  ],
  protection: [
    { title: "Only vetted deals reach you", text: "Every deal clears a multi-stage funnel of KYC, reference checks and investment-readiness screens." },
    { title: "Diligence, shared", text: "One independent diligence desk serves every member, so each investor pays a fraction of the cost." },
    { title: "Eyes on every investment", text: "Site visits and business reports on a fixed calendar, with cash flow and use-of-funds updates." },
    { title: "Recovery planned from day one", text: "Debt-first instruments with defined tenures and repayment schedules, backed by recovery support." },
    { title: "We invest alongside you", text: "BSV may provide first-loss cover, co-investment or a subordinated stake in the deals it syndicates." },
  ],
  steps: [
    { title: "Qualify deal", text: "Deals are screened before anyone sees them." },
    { title: "Showcase", text: "Qualified deals are presented to members." },
    { title: "Pool", text: "Investors come together around one deal." },
    { title: "Structure", text: "Terms and instruments are agreed and documented." },
    { title: "Monitor", text: "We track progress and report back." },
  ],
  processNote: "Mentorship and access to a curated network of investors and founders come with every deal.",
  platform: [
    { title: "Sign up for membership", text: "Join to see every deal we are raising.", action: "Become a member", destination: "syndicate" },
    { title: "Invest in the BSV fund", text: "Get full access to the portfolio.", action: "Invest in the fund", destination: "fund" },
    { title: "Help other angel networks form", text: "Activate the trust and relationships of your own network.", action: "Talk to us", destination: "contact" },
  ],
  closing: { title: "Start a conversation", text: "Tell us what you are building or what you would like to invest in." },
};
type FormSelection = { formType: "syndicate" | "fund"; investorType: "Individual" | "Institution" };
const SectionLabel = ({ number, label }: { number: string; label: string }) => <div className="nava-section-label"><span>{number}</span><span>{label}</span><span className="nava-label-rule" aria-hidden="true" /></div>;
const Rows = ({ rows }: { rows: { title: string; text: string }[] }) => <ol className="nava-numbered-rows">{rows.map((row, index) => <li key={row.title}><span className="nava-row-number">{String(index + 1).padStart(2, "0")}</span><div><h3>{row.title}</h3><p>{row.text}</p></div></li>)}</ol>;
const TextAction = ({ children, onClick }: { children: string; onClick: () => void }) => <Button variant="link" className="nava-text-action" onClick={onClick}>{children}<ArrowRight aria-hidden="true" /></Button>;

// Keep scroll reveals local so reduced motion does not change any shared page.
const Reveal = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const reduced = useReducedMotion();
  return reduced ? <div className={className}>{children}</div> : <ScrollReveal className={className}>{children}</ScrollReveal>;
};

// Both ends of each range count together. The final copy reserves its geometry.
const NavaNumeral = ({ raw }: { raw: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(() => prefersReducedMotion() ? raw : raw.replace(/\d+/g, "0"));
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === "undefined") { setText(raw); return; }
    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1500);
        setText(progress === 1 ? raw : raw.replace(/\d+/g, (digits) => String(Math.round(Number(digits) * easeOutCubic(progress)))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [raw]);
  return <span ref={ref} className="nava-count" aria-label={raw}><span className="nava-count-reserve" aria-hidden="true">{raw}</span><span className="nava-count-live" aria-hidden="true">{text}</span></span>;
};

const Process = () => {
  const [active, setActive] = useState("0");
  const reduced = useReducedMotion();
  return <Tabs value={active} onValueChange={setActive} className="nava-process-tabs">
    <TabsList className="nava-process-selector" aria-label="How NAVA works">{content.steps.map((step, index) => <TabsTrigger className="nava-process-step" value={String(index)} key={step.title}><span className="nava-step-number">{String(index + 1).padStart(2, "0")}</span><span>{step.title}</span>{active === String(index) && <motion.span className="nava-step-underline" layoutId="nava-process-underline" transition={{ duration: reduced ? 0 : 0.25 }} />}</TabsTrigger>)}</TabsList>
    <div className="nava-process-panels">{content.steps.map((step, index) => <TabsContent value={String(index)} key={step.title} className="nava-process-panel"><motion.div initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : 0.3 }}><span className="nava-process-large-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.text}</p><p className="nava-process-note">{content.processNote}</p></div></motion.div></TabsContent>)}</div>
  </Tabs>;
};

export default function Nava() {
  useNavaMetadata("NAVA Capital Network | Beyond S Ventures");
  const [deal, setDeal] = useState<NavaSampleDeal | null>(null);
  const [form, setForm] = useState<FormSelection | null>(null);
  const scrollAfterClose = useRef(false);
  const openForm = (formType: "syndicate" | "fund", investorType: "Individual" | "Institution" = "Individual") => setForm({ formType, investorType });
  const focusInvest = () => {
    const section = document.getElementById("invest");
    section?.focus({ preventScroll: true });
    section?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return <PageLayout title={content.hero.title} gradient="services" bareContent>
    <main className="nava-page">
      <section className="nava-hero-band">
        <div className="nava-page-container">
          <div className="nava-page-hero">
            <div className="nava-hero-copy"><p className="nava-eyebrow">{content.hero.title}</p><h1>{content.hero.tagline}</h1><p className="nava-hero-description">{content.hero.description}</p><div className="nava-main-actions"><Button asChild className="nava-main-action"><a href="#invest">{content.labels.invest}<ArrowRight aria-hidden="true" /></a></Button><Button asChild variant="outline" className="nava-main-action nava-main-action-outline"><Link to="/contact">{content.labels.fundraise}<ArrowRight aria-hidden="true" /></Link></Button></div></div>
          </div>
          <dl className="nava-plain-figures">{content.figures.map((figure) => <div key={figure.value}><dt><NavaNumeral raw={figure.value} /></dt><dd>{figure.label}</dd></div>)}</dl>
        </div>
      </section>
      <section className="nava-page-section"><div className="nava-page-container nava-editorial-split">
        <div className="nava-sticky-intro"><SectionLabel number="01" label="Why NAVA" /><h2>Why NAVA</h2><p>{content.whyIntro}</p></div><Reveal><Rows rows={content.why} /></Reveal>
      </div></section>
      <section className="nava-page-section"><div className="nava-page-container nava-editorial-split">
        <div className="nava-sticky-intro"><SectionLabel number="02" label="Built to protect your capital" /><h2>Built to protect<br /><span>your capital.</span></h2><p>{content.protectionIntro}</p></div><Reveal><Rows rows={content.protection} /></Reveal>
      </div></section>
      <section className="nava-page-section"><Reveal className="nava-page-container">
        <div className="nava-section-topline"><SectionLabel number="03" label="How it works" /><h2>How it works</h2></div><Process />
      </Reveal></section>
      <section className="nava-page-section" id="platform"><Reveal className="nava-page-container">
        <SectionLabel number="04" label="The platform" /><h2>The platform</h2>
        <div className="nava-open-columns">{content.platform.map((item, index) => <div key={item.title}><span className="nava-column-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.text}</p>{item.destination === "contact" ? <Button asChild variant="link" className="nava-text-action"><Link to="/contact">{item.action}<ArrowRight aria-hidden="true" /></Link></Button> : <TextAction onClick={() => openForm(item.destination === "fund" ? "fund" : "syndicate")}>{item.action}</TextAction>}</div>)}</div>
      </Reveal></section>
      <section className="nava-page-section"><Reveal className="nava-page-container">
        <SectionLabel number="05" label="Deals" /><h2>Raising now</h2>
        <div className="nava-deal-header" aria-hidden="true"><span>{content.labels.company}</span><span>{content.labels.sector}</span><span>{content.labels.raising}</span><span>{content.labels.instrument}</span><span /></div>
        {(["Raising now", "Upcoming"] as const).map((status) => <div key={status} className="nava-deal-group">{status === "Upcoming" && <h3 className="nava-upcoming-heading">Upcoming</h3>}<div className="nava-deal-rows">{navaDealsSample.filter((item) => item.status === status).map((item) => <Button variant="ghost" key={item.id} className="nava-deal-row" aria-label={`${content.labels.brief}, ${item.company}, ${item.status}, ${item.id}`} onClick={() => setDeal(item)}><span className="nava-deal-name"><strong>{item.company}</strong><span className={`nava-deal-status ${status === "Upcoming" ? "nava-deal-status-upcoming" : ""}`}><span aria-hidden="true" />{item.status}</span><small>{content.labels.sample}</small></span><span className="nava-deal-cell"><small>{content.labels.sector}</small>{item.sector}</span><span className="nava-deal-cell"><small>{content.labels.raising}</small>{item.raising}</span><span className="nava-deal-cell"><small>{content.labels.instrument}</small>{item.instrument}</span><span className="nava-deal-link">{content.labels.brief}<ArrowRight aria-hidden="true" /></span></Button>)}</div></div>)}
      </Reveal></section>
      <section className="nava-page-section" id="invest" tabIndex={-1}><Reveal className="nava-page-container">
        <SectionLabel number="06" label="Invest" /><h2>{content.labels.investHeading}</h2>
        <div className="nava-open-columns nava-invest-columns">{navaInvestmentOptions.map((option, index) => <div key={option.title}><span className="nava-column-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{option.title}</h3><p>{option.description}</p><TextAction onClick={() => openForm(option.formType, option.investorType)}>{option.action}</TextAction></div>)}</div>
      </Reveal></section>
      <section className="nava-partner-strip"><Reveal className="nava-page-container"><p className="nava-eyebrow">{content.labels.backedBy}</p><img src={bsvLogo} alt="Beyond S Ventures" width="236" height="120" /></Reveal></section>
      <section className="nava-page-closing"><Reveal className="nava-page-container"><h2>{content.closing.title}</h2><p>{content.closing.text}</p><Button asChild className="nava-main-action"><Link to="/contact">Partner with us<ArrowRight aria-hidden="true" /></Link></Button><a className="nava-closing-email" href={`mailto:${content.labels.email}`}>{content.labels.email}</a></Reveal></section>
    </main>
    <Dialog open={deal !== null} onOpenChange={(open) => { if (!open) setDeal(null); }}><DialogContent className="nava-dialog" onCloseAutoFocus={(event) => { if (scrollAfterClose.current) { event.preventDefault(); scrollAfterClose.current = false; requestAnimationFrame(focusInvest); } }}><DialogHeader><DialogTitle>Deal brief</DialogTitle><DialogDescription>{deal?.company}</DialogDescription></DialogHeader><div className="nava-deal-synopsis">{deal?.synopsis.map((line) => <p key={line}>{line}</p>)}</div><dl className="nava-brief-details"><div><dt>Raising</dt><dd>{deal?.raising}</dd></div><div><dt>Instrument</dt><dd>{deal?.instrument}</dd></div><div><dt>Sector</dt><dd>{deal?.sector}</dd></div></dl><Button className="nava-main-action" onClick={() => { scrollAfterClose.current = true; setDeal(null); }}>Request the full deal brief</Button></DialogContent></Dialog>
    <Dialog open={form !== null} onOpenChange={(open) => { if (!open) setForm(null); }}><DialogContent className="nava-dialog"><DialogHeader><DialogTitle>{form?.formType === "fund" ? "Invest in the fund" : "Join a deal syndicate"}</DialogTitle><DialogDescription>{form?.formType === "fund" ? "Full access to the BSV portfolio." : "Tell us about your interest in joining a deal."}</DialogDescription></DialogHeader>{form && <ServicesNewForm key={`${form.formType}-${form.investorType}`} formType={form.formType} investorType={form.investorType} />}</DialogContent></Dialog>
  </PageLayout>;
}

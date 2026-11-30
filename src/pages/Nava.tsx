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

// Original capital-stream drawing. No external artwork or borrowed assets.
const CapitalIllustration = () => <svg className="nava-capital-art" viewBox="0 0 560 480" fill="none" aria-hidden="true" focusable="false">
  <g className="nava-art-faint" strokeWidth="1">
    <ellipse cx="290" cy="368" rx="206" ry="74" /><ellipse cx="290" cy="368" rx="171" ry="58" />
    <path d="M84 368v20c0 41 92 74 206 74s206-33 206-74v-20M119 368v15c0 32 76 58 171 58s171-26 171-58v-15" />
    <path d="M36 302h74M438 268h87M47 190h33M479 181h45" />
  </g>
  <g className="nava-art-line" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M66 110c0 57 146 31 146 101s-41 72 0 114c19 20 53 31 78 43M280 56v99c0 58 67 67 67 122s-42 69-57 91M479 103c0 83-64 96-64 157s-58 77-125 108" />
    <path d="M76 112c0 50 148 29 148 99s-35 71 0 106M290 56v99c0 51 69 64 69 122M489 103c0 88-62 100-62 157" className="nava-art-faint" />
    <path d="M43 110V55h46v55M53 55V38h26v17M38 110h57M55 70h5m12 0h5M55 82h5m12 0h5M55 94h5m12 0h5" />
    <path d="M260 56V17h40v39M254 56h52M269 28h4m14 0h4M269 39h4m14 0h4" />
    <path d="M457 103V58l22-15 22 15v45M451 103h56M466 67h5m16 0h5M466 79h5m16 0h5M476 103V89h9v14" />
    <path d="M86 354v-37c-28-8-32-29-29-50 24 5 42 20 29 50M86 337c27-5 37-24 34-45-22 3-38 17-34 45M86 321l-17-35M87 333l21-27M480 358v-40c-27-13-30-35-24-54 25 7 36 28 24 54M480 340c27-8 36-27 31-46-24 5-34 23-31 46M480 320l-14-35M480 336l21-24" />
    <ellipse cx="290" cy="368" rx="122" ry="40" />
    <path d="M232 367h115M253 382h73M266 352h49" />
    <circle cx="66" cy="127" r="4" /><circle cx="280" cy="83" r="4" /><circle cx="479" cy="122" r="4" />
  </g>
  <g className="nava-art-gold" strokeWidth="1" strokeLinecap="round">
    <path d="M66 149c12 29 63 34 98 54M280 105v48M475 162c-8 21-25 38-38 60M253 334c13 16 26 23 37 34" />
    <ellipse cx="290" cy="368" rx="75" ry="23" />
    <path d="M319 210v12m-6-6h12M133 257v10m-5-5h10M399 100v10m-5-5h10" />
  </g>
</svg>;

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
            <CapitalIllustration />
          </div>
          <dl className="nava-plain-figures">{content.figures.map((figure) => <div key={figure.value}><dt><NavaNumeral raw={figure.value} /></dt><dd>{figure.label}</dd></div>)}</dl>
        </div>
      </section>
      <section className="nava-page-section nava-band-purple"><div className="nava-page-container nava-editorial-split">
        <div className="nava-sticky-intro"><SectionLabel number="01" label="Why NAVA" /><h2>Why NAVA</h2><p>{content.whyIntro}</p></div><Reveal><Rows rows={content.why} /></Reveal>
      </div></section>
      <section className="nava-page-section nava-band-deep"><div className="nava-page-container nava-editorial-split">
        <div className="nava-sticky-intro"><SectionLabel number="02" label="Built to protect your capital" /><h2>Built to protect<br /><span>your capital.</span></h2><p>{content.protectionIntro}</p></div><Reveal><Rows rows={content.protection} /></Reveal>
      </div></section>
      <section className="nava-page-section nava-band-gradient"><Reveal className="nava-page-container">
        <div className="nava-section-topline"><SectionLabel number="03" label="How it works" /><h2>How it works</h2></div><Process />
      </Reveal></section>
      <section className="nava-page-section nava-band-purple" id="platform"><Reveal className="nava-page-container">
        <SectionLabel number="04" label="The platform" /><h2>The platform</h2>
        <div className="nava-open-columns">{content.platform.map((item, index) => <div key={item.title}><span className="nava-column-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.text}</p>{item.destination === "contact" ? <Button asChild variant="link" className="nava-text-action"><Link to="/contact">{item.action}<ArrowRight aria-hidden="true" /></Link></Button> : <TextAction onClick={() => openForm(item.destination === "fund" ? "fund" : "syndicate")}>{item.action}</TextAction>}</div>)}</div>
      </Reveal></section>
      <section className="nava-page-section nava-band-deep"><Reveal className="nava-page-container">
        <SectionLabel number="05" label="Deals" /><h2>Raising now</h2>
        <div className="nava-deal-header" aria-hidden="true"><span>{content.labels.company}</span><span>{content.labels.sector}</span><span>{content.labels.raising}</span><span>{content.labels.instrument}</span><span /></div>
        {(["Raising now", "Upcoming"] as const).map((status) => <div key={status} className="nava-deal-group">{status === "Upcoming" && <h3 className="nava-upcoming-heading">Upcoming</h3>}<div className="nava-deal-rows">{navaDealsSample.filter((item) => item.status === status).map((item) => <Button variant="ghost" key={item.id} className="nava-deal-row" aria-label={`${content.labels.brief}, ${item.company}, ${item.status}, ${item.id}`} onClick={() => setDeal(item)}><span className="nava-deal-name"><strong>{item.company}</strong><span className={`nava-deal-status ${status === "Upcoming" ? "nava-deal-status-upcoming" : ""}`}><span aria-hidden="true" />{item.status}</span><small>{content.labels.sample}</small></span><span className="nava-deal-cell"><small>{content.labels.sector}</small>{item.sector}</span><span className="nava-deal-cell"><small>{content.labels.raising}</small>{item.raising}</span><span className="nava-deal-cell"><small>{content.labels.instrument}</small>{item.instrument}</span><span className="nava-deal-link">{content.labels.brief}<ArrowRight aria-hidden="true" /></span></Button>)}</div></div>)}
      </Reveal></section>
      <section className="nava-page-section nava-band-gradient" id="invest" tabIndex={-1}><Reveal className="nava-page-container">
        <SectionLabel number="06" label="Invest" /><h2>{content.labels.investHeading}</h2>
        <div className="nava-open-columns nava-invest-columns">{navaInvestmentOptions.map((option, index) => <div key={option.title}><span className="nava-column-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{option.title}</h3><p>{option.description}</p><TextAction onClick={() => openForm(option.formType, option.investorType)}>{option.action}</TextAction></div>)}</div>
      </Reveal></section>
      <section className="nava-partner-strip nava-band-deep"><Reveal className="nava-page-container"><p className="nava-eyebrow">{content.labels.backedBy}</p><img src={bsvLogo} alt="Beyond S Ventures" width="236" height="120" /></Reveal></section>
      <section className="nava-page-closing nava-band-purple"><Reveal className="nava-page-container"><h2>{content.closing.title}</h2><p>{content.closing.text}</p><Button asChild className="nava-main-action"><Link to="/contact">Partner with us<ArrowRight aria-hidden="true" /></Link></Button><a className="nava-closing-email" href={`mailto:${content.labels.email}`}>{content.labels.email}</a></Reveal></section>
    </main>
    <Dialog open={deal !== null} onOpenChange={(open) => { if (!open) setDeal(null); }}><DialogContent className="nava-dialog" onCloseAutoFocus={(event) => { if (scrollAfterClose.current) { event.preventDefault(); scrollAfterClose.current = false; requestAnimationFrame(focusInvest); } }}><DialogHeader><DialogTitle>Deal brief</DialogTitle><DialogDescription>{deal?.company}</DialogDescription></DialogHeader><div className="nava-deal-synopsis">{deal?.synopsis.map((line) => <p key={line}>{line}</p>)}</div><dl className="nava-brief-details"><div><dt>Raising</dt><dd>{deal?.raising}</dd></div><div><dt>Instrument</dt><dd>{deal?.instrument}</dd></div><div><dt>Sector</dt><dd>{deal?.sector}</dd></div></dl><Button className="nava-main-action" onClick={() => { scrollAfterClose.current = true; setDeal(null); }}>Request the full deal brief</Button></DialogContent></Dialog>
    <Dialog open={form !== null} onOpenChange={(open) => { if (!open) setForm(null); }}><DialogContent className="nava-dialog"><DialogHeader><DialogTitle>{form?.formType === "fund" ? "Invest in the fund" : "Join a deal syndicate"}</DialogTitle><DialogDescription>{form?.formType === "fund" ? "Full access to the BSV portfolio." : "Tell us about your interest in joining a deal."}</DialogDescription></DialogHeader>{form && <ServicesNewForm key={`${form.formType}-${form.investorType}`} formType={form.formType} investorType={form.investorType} />}</DialogContent></Dialog>
  </PageLayout>;
}

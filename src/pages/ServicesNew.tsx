import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BarChart3, CircleDollarSign, FileCheck2, Handshake, Leaf, Network, Rocket, ShieldCheck, Users, Wallet, type LucideIcon } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";
import ServicesNewForm from "@/components/ServicesNewForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { dealsSample, type SampleDeal } from "@/data/dealsSample";
import "./services-new.css";

// Local copies of Services' stat parsing and block helpers preserve the current page.
export const statParts = (value: string) => {
  const match = value.match(/^(\$)?([\d,.]+)(.*)$/);
  if (!match) return { target: 0, prefix: "", suffix: value, decimals: 0, thousands: false };
  const numeric = match[2].replace(/,/g, "");
  const decimals = numeric.includes(".") ? numeric.split(".")[1].length : 0;
  return { target: Number(numeric), prefix: match[1] ?? "", suffix: match[3] ?? "", decimals, thousands: match[2].includes(",") };
};
const AnimatedStat = ({ value, label }: { value: string; label: string }) => {
  const reducedMotion = useReducedMotion();
  return <div className="blog-stat-box draft-stat"><div className="draft-stat-value"><span aria-hidden="true" className="invisible">{value}</span>{reducedMotion ? <span>{value}</span> : <CountUp {...statParts(value)} duration={1500} />}</div><p className="draft-stat-label">{label}</p></div>;
};
const StatBlock = ({ stats }: { stats: readonly { value: string; label: string }[] }) => <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">{stats.map((stat) => <AnimatedStat key={stat.label} {...stat} />)}</div>;

const why = [
  ["Capital with purpose", "Impact-linked financing that rewards measurable results."],
  ["Support beyond the cheque", "Mentorship, technical assistance and access to a trusted network."],
  ["Local roots, global reach", "Deep presence in Bangladesh, open to investors worldwide."],
  ["One connected pathway", "Build, accelerate and invest in one place, from idea to investment."],
];
const protection = [
  ["Only vetted deals reach you", "Every deal clears a multi-stage funnel of KYC, reference checks and investment-readiness screens before it is shown."],
  ["Diligence, shared", "One independent diligence desk serves every member, so each investor pays a fraction of the cost."],
  ["Eyes on every investment", "Site visits and business reports on a fixed calendar, with cash flow and use-of-funds updates."],
  ["Recovery planned from day one", "Debt-first instruments with defined tenures and repayment schedules, backed by recovery support."],
  ["We invest alongside you", "BSV may provide first-loss cover, co-investment or a subordinated stake in the deals it syndicates."],
];
const services = [
  { id: "build", number: "03", label: "Build", icon: Leaf, name: "Venture Building", description: "Scaling innovative solutions that advance climate resilience in Bangladesh: agriculture, water, and food security.", programs: ["Orange Corners Access to Finance", "Orange Corners Innovation Fund", "Climate Innovation Fund"], stats: [{ value: "12,000+", label: "Farmers impacted" }, { value: "$350K+", label: "Mobilized under CIF 1" }, { value: "15", label: "Enterprises supported" }] },
  { id: "accelerate", number: "04", label: "Accelerate", icon: Rocket, name: "Venture Acceleration", description: "Equipping early-stage entrepreneurs with the resources to build sustainable, investment-ready enterprises through acceleration, technical assistance, and tailored funding.", programs: ["Orange Corners Innovation Fund"], stats: [{ value: "$3.8mn+", label: "Largest accelerator in Bangladesh" }, { value: "1,700+", label: "Jobs created" }, { value: "73", label: "Companies financed" }] },
  { id: "invest", number: "05", label: "Invest", icon: BarChart3, name: "Fund Management and Capital", description: "Deploying flexible capital through funds and syndicated deals, with equity, quasi-equity and performance-linked debt, to drive commercial returns with measurable impact.", programs: ["Beyonder Fund", "NAVA Capital Network"], stats: [{ value: "$200K", label: "Sponsor fund mandate" }, { value: "$2.5mn", label: "Commitments raised" }, { value: "$500K", label: "Deployed to startups" }] },
];
const process = [
  { name: "Qualify deal", text: "Deals are screened before anyone sees them.", icon: FileCheck2 },
  { name: "Showcase", text: "Qualified deals are presented to members.", icon: Users },
  { name: "Pool", text: "Investors come together around one deal.", icon: Network },
  { name: "Structure", text: "Terms and instruments are agreed and documented.", icon: Handshake },
  { name: "Monitor", text: "We track progress and report back.", icon: BarChart3 },
];
const platform = [
  { name: "Sign up for membership", text: "Join to see every deal we are raising.", action: "Join a deal syndicate", icon: Users, form: "syndicate" },
  { name: "Invest in the BSV fund", text: "Get full access to the portfolio.", action: "Invest in the fund", icon: Wallet, form: "fund" },
  { name: "Help other angel networks form", text: "Activate the trust and relationships of your own network.", action: "Contact us", icon: Network, form: "contact" },
] as const;
export const investmentOptions = [
  { name: "Individual", text: "USD 25,000 to 50,000 per deal. 1 seat per deal.", icon: Users, form: "syndicate", type: "Individual" },
  { name: "Institution", text: "Ticket size to be confirmed. Maximum 3 seats per deal.", icon: ShieldCheck, form: "syndicate", type: "Institution" },
  { name: "Invest in the fund", text: "Full access to the BSV portfolio.", icon: CircleDollarSign, form: "fund", type: "Individual" },
] as const;

type ActiveDialog = { kind: "program"; name: string } | { kind: "deal"; deal: SampleDeal } | { kind: "form"; formType: "syndicate" | "fund"; investorType: "Individual" | "Institution" };
const Section = ({ number, label, title, id, children }: { number: string; label: string; title: string; id?: string; children: ReactNode }) => {
  const reducedMotion = useReducedMotion();
  const content = <section id={id} className="draft-section"><div className="draft-section-label"><span>{number}</span><span>{label}</span></div><h2 className="draft-heading">{title}</h2>{children}</section>;
  return reducedMotion ? content : <ScrollReveal>{content}</ScrollReveal>;
};
const LineIcon = ({ icon: Icon }: { icon: LucideIcon }) => <Icon size={28} strokeWidth={1.2} className="shrink-0 text-service-lavender" aria-hidden="true" />;
const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
};

const ServicesNew = () => {
  const [active, setActive] = useState<ActiveDialog | null>(null);
  const returnToInvest = useRef(false);
  useEffect(() => {
    const originalTitle = document.title;
    const existing = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const originalRobots = existing?.content;
    const robots = existing ?? document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    if (!existing) document.head.appendChild(robots);
    const draftTitle = "Services (new draft) | Beyond S Ventures";
    document.title = draftTitle;
    // Keep the route-specific title if the preview host reapplies app-level metadata.
    const titleObserver = new MutationObserver(() => { if (document.title !== draftTitle) document.title = draftTitle; });
    const titleNode = document.querySelector("title");
    if (titleNode) titleObserver.observe(titleNode, { childList: true, subtree: true, characterData: true });
    return () => { titleObserver.disconnect(); document.title = originalTitle; if (existing && originalRobots !== undefined) existing.content = originalRobots; else robots.remove(); };
  }, []);
  const openForm = (formType: "syndicate" | "fund", investorType: "Individual" | "Institution" = "Individual") => setActive({ kind: "form", formType, investorType });
  const dealCard = (deal: SampleDeal) => <Button key={deal.id} variant="ghost" className="draft-card flex-col gap-0" onClick={() => setActive({ kind: "deal", deal })} aria-label={`Open ${deal.id} deal brief`}><div className="flex flex-wrap gap-2"><span className="rounded-sm border border-service-lavender/40 px-2 py-1 text-[10px] font-normal">Sample, replace with real deal</span><span className="border border-service-lavender/25 px-2 py-1 text-[10px]">{deal.status}</span></div><div className="mt-8 flex items-center justify-between gap-3"><h3>{deal.company}</h3><ArrowUpRight className="h-5 w-5 text-service-lavender" /></div><p className="draft-copy mt-2">{deal.sector}</p><div className="mt-8 space-y-2 border-t border-service-lavender/20 pt-5 text-sm font-normal"><p>Raising: {deal.raising}</p><p>Instrument: {deal.instrument}</p></div></Button>;
  return <PageLayout title="Services" gradient="services" bareContent>
    <main className="services-new"><div className="draft-inner">
      <section className="draft-hero">
        <div className="grid gap-8 md:grid-cols-[1fr_1.15fr] md:items-end">
          <div><p className="mb-7 text-[11px] uppercase text-service-lavender">Beyond S Ventures</p><h1>Services</h1></div>
          <div><p className="draft-tagline">Ignite ventures that last.</p><p className="draft-copy mt-6 max-w-lg">Beyond S Ventures builds, accelerates and finances early-stage enterprises across Bangladesh, from first idea to investor-ready growth.</p></div>
        </div>
        <div className="mt-12 flex flex-wrap gap-5 border-t border-service-lavender/25 pt-6 sm:gap-10">{["Build", "Accelerate", "Invest"].map((label, index) => <Button key={label} asChild variant="ghost" className="draft-link h-auto px-0 py-2 text-xs"><a href={`#${label.toLowerCase()}`}><span className="text-service-lavender">0{index + 1}</span>{label}<ArrowDown size={14} aria-hidden="true" /></a></Button>)}</div>
      </section>
      <Section number="01" label="Why BSV" title="One connected pathway.">
        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">{why.map(([title, text], index) => <div key={title} className="flex gap-5 border-t border-service-lavender/20 pt-6"><span className="text-3xl font-light text-service-lavender">0{index + 1}</span><div><h3 className="font-sans text-lg font-semibold">{title}</h3><p className="draft-copy mt-3">{text}</p></div></div>)}</div>
      </Section>
      <Section number="02" label="Protected by design" title="Built to protect your capital">
        <div className="grid gap-10 lg:grid-cols-[.45fr_1fr]"><div className="flex items-start gap-5"><ShieldCheck size={80} strokeWidth={.8} className="text-service-lavender" aria-hidden="true" /></div><div className="space-y-6">{protection.map(([title, text], index) => <div key={title} className="flex gap-5 border-b border-service-lavender/15 pb-6"><span className="pt-1 text-xs text-service-lavender">0{index + 1}</span><div><h3 className="font-sans text-lg font-semibold">{title}</h3><p className="draft-copy mt-2">{text}</p></div></div>)}</div></div>
      </Section>
      {services.map((service) => <Section key={service.id} number={service.number} label={service.label} title={service.name} id={service.id}>
        <div className="flex items-start gap-6"><LineIcon icon={service.icon} /><p className="draft-copy max-w-2xl">{service.description}</p></div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">{service.programs.map((name) => {
          const body = <><span className="flex-1 text-sm leading-6">{name}</span><ArrowUpRight className="mt-1 shrink-0 text-service-lavender" aria-hidden="true" /></>;
          return name === "NAVA Capital Network" ? <Button key={name} asChild variant="ghost" className="draft-card"><Link to="/nava">{body}</Link></Button> : service.id === "build" && name === "Orange Corners Innovation Fund" ? <Button key={name} asChild variant="ghost" className="draft-card"><a href="#accelerate">{body}</a></Button> : <Button key={name} variant="ghost" className="draft-card" onClick={() => setActive({ kind: "program", name })}>{body}</Button>;
        })}</div>
        <StatBlock stats={service.stats} />
      </Section>)}
      <Section number="06" label="How it works" title="From qualified deal to lasting partnership.">
        <ol className="grid gap-8 md:grid-cols-5">{process.map((step, index) => <li key={step.name} className="border-t border-service-lavender/25 pt-5"><div className="mb-6 flex items-center justify-between"><LineIcon icon={step.icon} /><span className="text-xs text-service-lavender">0{index + 1}</span></div><h3 className="font-sans text-base font-semibold">{step.name}</h3><p className="draft-copy mt-3 text-sm">{step.text}</p></li>)}</ol>
        <p className="draft-copy mt-10 border-t border-service-lavender/20 pt-6">Mentorship and access to a curated network of investors and founders come with every deal.</p>
      </Section>
      <Section number="07" label="The platform" title="Connect with opportunity.">
        <div className="grid gap-4 md:grid-cols-3">{platform.map((item) => <article key={item.name} className="draft-card flex flex-col"><LineIcon icon={item.icon} /><h3 className="mt-7">{item.name}</h3><p className="draft-copy mb-8 mt-3">{item.text}</p>{item.form === "contact" ? <Button asChild variant="ghost" className="draft-link mt-auto justify-start px-0"><Link to="/contact">{item.action}<ArrowUpRight aria-hidden="true" /></Link></Button> : <Button variant="ghost" className="draft-link mt-auto h-auto justify-start whitespace-normal px-0 text-left" onClick={() => { scrollTo("invest-with-us"); openForm(item.form); }}>{item.action}<ArrowUpRight aria-hidden="true" /></Button>}</article>)}</div>
      </Section>
      <Section number="08" label="Deals" title="Raising now">
        <div className="grid gap-4 md:grid-cols-2">{dealsSample.filter((deal) => deal.status === "Raising now").map(dealCard)}</div>
        <h3 className="mb-6 mt-12 text-3xl font-light">Upcoming</h3><div className="grid gap-4 md:grid-cols-2">{dealsSample.filter((deal) => deal.status === "Upcoming").map(dealCard)}</div>
      </Section>
      <Section number="09" label="Invest with us" title="Choose your way to invest." id="invest-with-us">
        <div className="grid gap-4 md:grid-cols-3">{investmentOptions.map((option) => <Button key={option.name} variant="ghost" className="draft-card flex-col gap-0" onClick={() => openForm(option.form, option.type)}><LineIcon icon={option.icon} /><h3 className="mt-7">{option.name}</h3><p className="draft-copy mb-8 mt-3 font-normal">{option.text}</p><span className="mt-auto flex items-center gap-2 text-sm">{option.form === "syndicate" ? "Join a deal syndicate" : "Invest in the fund"}<ArrowUpRight aria-hidden="true" /></span></Button>)}</div>
      </Section>
      <Section number="10" label="Partner with us" title="Start a conversation">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><p className="draft-copy">Tell us what you are building or what you would like to invest in.</p><Button asChild size="lg" className="draft-action"><Link to="/contact">Partner with us<ArrowUpRight aria-hidden="true" /></Link></Button></div>
      </Section>
    </div></main>
    <Dialog open={active !== null} onOpenChange={(open) => { if (!open) setActive(null); }}><DialogContent className="services-new-dialog" onCloseAutoFocus={(event) => {
      if (returnToInvest.current) {
        event.preventDefault();
        returnToInvest.current = false;
        requestAnimationFrame(() => { scrollTo("invest-with-us"); document.getElementById("invest-with-us")?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true }); });
      }
    }}>
      <DialogHeader><DialogTitle>{active?.kind === "program" ? active.name : active?.kind === "deal" ? "Deal brief" : active?.kind === "form" && active.formType === "syndicate" ? "Join a deal syndicate" : "Invest in the fund"}</DialogTitle><DialogDescription className="text-service-lavender">{active?.kind === "program" ? "Program summary to be added." : active?.kind === "deal" ? "Sample, replace with real deal" : "Tell us how you would like to invest."}</DialogDescription></DialogHeader>
      {active?.kind === "program" && <DialogClose asChild><Button className="draft-action">Close</Button></DialogClose>}
      {active?.kind === "deal" && <div className="space-y-6"><h3 className="text-2xl">{active.deal.company}</h3><div className="text-sm leading-7 text-service-lavender">{active.deal.synopsis.map((line) => <p key={line}>{line}</p>)}</div><dl className="space-y-3 text-sm">{[["Raising", active.deal.raising], ["Instrument", active.deal.instrument], ["Sector", active.deal.sector]].map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-3 border-b border-service-lavender/20 pb-3"><dt className="text-service-lavender">{label}</dt><dd>{value}</dd></div>)}</dl><Button className="draft-action h-auto w-full whitespace-normal" onClick={() => { returnToInvest.current = true; setActive(null); }}>Request the full deal brief<ArrowDown aria-hidden="true" /></Button></div>}
      {active?.kind === "form" && <ServicesNewForm key={`${active.formType}-${active.investorType}`} formType={active.formType} investorType={active.investorType} />}
    </DialogContent></Dialog>
  </PageLayout>;
};
export default ServicesNew;

import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, BarChart3, Leaf, Plus, Rocket } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";
import servicesHero from "@/assets/services-hero.jpg";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import "./services.css";

// Local service stat helpers keep formatting and animations independent of the archived page.
export const statParts = (value: string) => {
  const match = value.match(/^(\$)?([\d,.]+)(.*)$/);
  if (!match) return { target: 0, prefix: "", suffix: value, decimals: 0, thousands: false };
  const numeric = match[2].replace(/,/g, "");
  const decimals = numeric.includes(".") ? numeric.split(".")[1].length : 0;
  return { target: Number(numeric), prefix: match[1] ?? "", suffix: match[3] ?? "", decimals, thousands: match[2].includes(",") };
};
const AnimatedStat = ({ value, label }: { value: string; label: string }) => {
  const reducedMotion = useReducedMotion();
  return <div className="blog-stat-box service-stat"><div className="service-stat-value"><span aria-hidden="true" className="invisible">{value}</span>{reducedMotion ? <span>{value}</span> : <CountUp {...statParts(value)} duration={1500} />}</div><p className="service-stat-label">{label}</p></div>;
};
const StatBlock = ({ stats }: { stats: readonly { value: string; label: string }[] }) => <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">{stats.map((stat) => <AnimatedStat key={stat.label} {...stat} />)}</div>;

export const services = [
  { id: "accelerate", number: "01", label: "Accelerate", icon: Rocket, name: "Acceleration & Investment Readiness", description: "Acceleration, technical assistance and tailored funding for investment-ready early-stage enterprises.", programs: ["Climate Innovation Fund (CIF)", "Orange Corners Innovation Fund (OCIF)", "Biniyog Briddhi (BB)", "Transform"], stats: [{ value: "$3.8mn+", label: "Largest accelerator in Bangladesh" }, { value: "1,700+", label: "Jobs created" }, { value: "73", label: "Companies financed" }] },
  { id: "invest", number: "02", label: "Invest", icon: BarChart3, name: "Investments & Advisory", description: "Investment and advisory support for early-stage enterprises through funds and syndicated deals.", programs: ["BSV", "NAVA Capital Network"], stats: [{ value: "$200K", label: "Sponsor fund mandate" }, { value: "$2.5mn", label: "Commitments raised" }, { value: "$500K", label: "Deployed to startups" }] },
  { id: "insights", number: "03", label: "Insights", icon: Leaf, name: "Knowledge & Insights", description: "Research and ecosystem mapping that informs founders, investors and partners.", programs: ["Access to Finance Landscape and Inclusive Development (AFLID)", "RMG & Textile Sector Challenge Fund", "Ecosystem Mapping & Study"], stats: [] },
];

const titleLines = [["Acceleration &", "Investment Readiness"], ["Investments", "& Advisory"], ["Knowledge", "& Insights"]];
export const servicesMetadata = {
  title: "Acceleration, Investments & Insights | Beyond S Ventures",
  description: "We accelerate, invest and advise early-stage enterprises across Bangladesh, backed by research and market insight.",
};
export const serviceProgramLink = (name: string) => name === "NAVA Capital Network" ? "/nava" : services[2].programs.includes(name) ? "/insights?tab=research" : name === "Orange Corners Innovation Fund (OCIF)" ? "https://www.orangecorners.com/more-than-incubation/orange-corners-innovation-fund-ocif/" : null;

const Services = () => {
  const [active, setActive] = useState<{ kind: "program"; name: string } | null>(null);
  useEffect(() => {
    const originalTitle = document.title;
    const pageTitle = servicesMetadata.title;
    document.title = pageTitle;
    const metadata = [
      ["name", "description", servicesMetadata.description],
      ["property", "og:title", pageTitle],
      ["property", "og:description", servicesMetadata.description],
      ["name", "twitter:title", pageTitle],
      ["name", "twitter:description", servicesMetadata.description],
    ].map(([attribute, key, value]) => {
      const existing = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      const element = existing ?? document.createElement("meta");
      const previous = element.getAttribute("content");
      element.setAttribute(attribute, key);
      element.setAttribute("content", value);
      if (!existing) document.head.appendChild(element);
      return { element, previous, created: !existing };
    });
    // Keep the route-specific title if the preview host reapplies app-level metadata.
    const titleObserver = new MutationObserver(() => { if (document.title !== pageTitle) document.title = pageTitle; });
    const titleNode = document.querySelector("title");
    if (titleNode) titleObserver.observe(titleNode, { childList: true, subtree: true, characterData: true });
    return () => {
      titleObserver.disconnect(); document.title = originalTitle;
      metadata.forEach(({ element, previous, created }) => {
        if (created) element.remove();
        else if (previous === null) element.removeAttribute("content");
        else element.setAttribute("content", previous);
      });
    };
  }, []);
  return <PageLayout
    gradient="services"
    title="Services"
    subtitle={servicesMetadata.description}
    heroImage={servicesHero}
    heroAlt="Lettuce field with mountains in the background"
  >
    <div className="services-page space-y-28 md:space-y-40">
      <ScrollReveal>
        <section className="grid gap-10 border-y border-service-lavender/15 py-10 md:grid-cols-[0.8fr_1.2fr] md:items-end md:py-14">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-service-lavender/60">How we work</p>
            <h2 className="mt-4 text-4xl font-light leading-tight text-service-paper md:text-6xl">Support for every<br /><span className="text-service-lavender">stage of growth.</span></h2>
          </div>
          <div>
            <p className="max-w-xl text-sm leading-7 text-service-paper/65 md:text-base">Our three services bring together acceleration and investment readiness, investments and advisory, and knowledge and insights.</p>
            <div className="mt-8 flex items-center justify-between border-t border-service-lavender/20 pt-5">
              {services.map((service, index) => (
                <div key={service.id} className="flex flex-1 items-center justify-center gap-3 sm:gap-4">
                  <a href={`#${service.id}`} className="group flex items-center gap-2 text-service-paper/70 transition-colors hover:text-service-paper">
                    <span className="text-xs text-service-lavender/50 transition-colors group-hover:text-service-lavender/80">0{index + 1}</span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] underline-offset-2 transition-all group-hover:underline sm:text-xs">{service.label}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>
      {services.map((service, index) => {
        const Icon = service.icon;
        return <ScrollReveal key={service.id}>
          <section id={service.id} className="group scroll-mt-24 border-t border-service-lavender/15 pt-12 md:pt-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="mb-5 flex items-center gap-3 text-service-lavender/65">
                  <Icon className="h-5 w-5" aria-hidden="true" /><span className="text-[10px] font-medium uppercase tracking-[0.25em]">{service.number} / {service.label}</span>
                </div>
                <h2 className="text-4xl font-light not-italic leading-[1.05] text-service-paper md:text-6xl">{titleLines[index][0]}<br /><span className="text-service-lavender">{titleLines[index][1]}</span></h2>
                <p className="mt-7 max-w-md text-sm leading-7 text-service-paper/65">{service.description}</p>
              </div>
            </div>
        <div className="mt-9 service-programs">
          <p className="service-program-label">Programs</p>
          <div className="service-program-links">{service.programs.map((name, programIndex) => {
          const destination = serviceProgramLink(name);
          const ProgramIcon = destination ? ArrowUpRight : Plus;
          const body = <><span className="service-program-name">{name}</span>{" "}<ProgramIcon className="service-program-icon" aria-hidden="true" /></>;
          return <Fragment key={name}>
            {programIndex > 0 && <span className="service-program-dot" aria-hidden="true"> · </span>}
            {destination?.startsWith("/") ? <Button asChild variant="ghost" className="service-program-link"><Link to={destination}>{body}</Link></Button> : destination ? <Button asChild variant="ghost" className="service-program-link"><a href={destination} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`}>{body}</a></Button> : <Button variant="ghost" className="service-program-link" onClick={() => setActive({ kind: "program", name })}>{body}</Button>}
          </Fragment>;
        })}</div></div>
        {service.stats.length > 0 && <StatBlock stats={service.stats} />}
          </section>
        </ScrollReveal>;
      })}
    </div>
    <Dialog open={active !== null} onOpenChange={(open) => { if (!open) setActive(null); }}>
      <DialogContent className="services-page-dialog">
        <DialogHeader><DialogTitle>{active?.name}</DialogTitle><DialogDescription className="text-service-lavender">Program summary to be added.</DialogDescription></DialogHeader>
        <DialogClose asChild><Button className="service-action">Close</Button></DialogClose>
      </DialogContent>
    </Dialog>
  </PageLayout>;
};
export default Services;

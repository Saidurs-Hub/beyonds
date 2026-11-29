import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, BarChart3, Leaf, Rocket } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";
import servicesHero from "@/assets/services-hero.jpg";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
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

const services = [
  { id: "build", number: "01", label: "Build", icon: Leaf, name: "Venture Building", description: "Scaling innovative solutions that advance climate resilience in Bangladesh: agriculture, water, and food security.", programs: ["Orange Corners Access to Finance", "Orange Corners Innovation Fund", "Climate Innovation Fund"], stats: [{ value: "12,000+", label: "Farmers impacted" }, { value: "$350K+", label: "Mobilized under CIF 1" }, { value: "15", label: "Enterprises supported" }] },
  { id: "accelerate", number: "02", label: "Accelerate", icon: Rocket, name: "Venture Acceleration", description: "Equipping early-stage entrepreneurs with the resources to build sustainable, investment-ready enterprises through acceleration, technical assistance, and tailored funding.", programs: ["Orange Corners Innovation Fund"], stats: [{ value: "$3.8mn+", label: "Largest accelerator in Bangladesh" }, { value: "1,700+", label: "Jobs created" }, { value: "73", label: "Companies financed" }] },
  { id: "invest", number: "03", label: "Invest", icon: BarChart3, name: "Fund Management and Capital", description: "Deploying flexible capital through funds and syndicated deals, with equity, quasi-equity and performance-linked debt, to drive commercial returns with measurable impact.", programs: ["Beyonder Fund", "NAVA Capital Network"], stats: [{ value: "$200K", label: "Sponsor fund mandate" }, { value: "$2.5mn", label: "Commitments raised" }, { value: "$500K", label: "Deployed to startups" }] },
];

const stageLabels = ["Build", "Accelerate", "Invest"];
const stageIds = ["build", "accelerate", "invest"];
const titleLines = [["Venture", "Building"], ["Venture", "Acceleration"], ["Fund Management", "and Capital"]];

const ServicesNew = () => {
  const [active, setActive] = useState<{ kind: "program"; name: string } | null>(null);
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
  return <PageLayout
    gradient="services"
    title="Services"
    subtitle="Ignite ventures that last. We build, accelerate and finance early-stage enterprises across Bangladesh, from first idea to investor-ready growth."
    heroImage={servicesHero}
    heroAlt="Lettuce field with mountains in the background"
  >
    <div className="services-new space-y-28 md:space-y-40">
      <ScrollReveal>
        <section className="grid gap-10 border-y border-service-lavender/15 py-10 md:grid-cols-[0.8fr_1.2fr] md:items-end md:py-14">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-service-lavender/60">How we work</p>
            <h2 className="mt-4 text-4xl font-light leading-tight text-service-paper md:text-6xl">Capital for every<br /><span className="text-service-lavender">stage of growth.</span></h2>
          </div>
          <div>
            <p className="max-w-xl text-sm leading-7 text-service-paper/65 md:text-base">Our three services form one connected pathway: building new ventures, accelerating them to investment readiness, and investing in them through funds and syndicated deals.</p>
            <div className="mt-8 flex items-center justify-between border-t border-service-lavender/20 pt-5">
              {stageLabels.map((stage, index) => (
                <div key={stage} className="flex flex-1 items-center justify-center gap-3 sm:gap-4">
                  <a href={`#${stageIds[index]}`} className="group flex items-center gap-2 text-service-paper/70 transition-colors hover:text-service-paper">
                    <span className="text-xs text-service-lavender/50 transition-colors group-hover:text-service-lavender/80">0{index + 1}</span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] underline-offset-2 transition-all group-hover:underline sm:text-xs">{stage}</span>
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
        <div className="mt-9 grid gap-4 md:grid-cols-3">{service.programs.map((name) => {
          const body = <><span className="flex-1 text-sm leading-6">{name}</span><ArrowUpRight className="mt-1 shrink-0 text-service-lavender" aria-hidden="true" /></>;
          return name === "NAVA Capital Network" ? <Button key={name} asChild variant="ghost" className="draft-card"><Link to="/nava">{body}</Link></Button> : name === "Orange Corners Innovation Fund" ? <Button key={name} asChild variant="ghost" className="draft-card"><a href="https://www.orangecorners.com/more-than-incubation/orange-corners-innovation-fund-ocif/" target="_blank" rel="noopener noreferrer" aria-label="Orange Corners Innovation Fund (opens in a new tab)">{body}</a></Button> : name === "Orange Corners Access to Finance" ? <Button key={name} asChild variant="ghost" className="draft-card"><a href="https://www.orangecorners.com/country/bangladesh/" target="_blank" rel="noopener noreferrer" aria-label="Orange Corners Access to Finance (opens in a new tab)">{body}</a></Button> : <Button key={name} variant="ghost" className="draft-card" onClick={() => setActive({ kind: "program", name })}>{body}</Button>;
        })}</div>
        <StatBlock stats={service.stats} />
          </section>
        </ScrollReveal>;
      })}
    </div>
    <Dialog open={active !== null} onOpenChange={(open) => { if (!open) setActive(null); }}>
      <DialogContent className="services-new-dialog">
        <DialogHeader><DialogTitle>{active?.name}</DialogTitle><DialogDescription className="text-service-lavender">Program summary to be added.</DialogDescription></DialogHeader>
        <DialogClose asChild><Button className="draft-action">Close</Button></DialogClose>
      </DialogContent>
    </Dialog>
  </PageLayout>;
};
export default ServicesNew;

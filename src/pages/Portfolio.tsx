import PageLayout from "@/components/PageLayout";
import ScrollReveal from "@/components/ScrollReveal";
import { openExternalLink } from "@/lib/openExternalLink";
import { Sprout, ShoppingBag, Briefcase, Truck, Factory, Building2 } from "lucide-react";
import portfolioHero from "@/assets/investments-hero.jpg";
import relaxyLogo from "@/assets/portfolio-logos/relaxy.png";
import shikhoLogo from "@/assets/portfolio-logos/shikho.png";
import cholporiLogo from "@/assets/portfolio-logos/cholpori.png";
import shomvobLogo from "@/assets/portfolio-logos/shomvob.png";
import brtlLogo from "@/assets/portfolio-logos/brtl.png";
import shondhibazarLogo from "@/assets/portfolio-logos/shondhibazar.png";
import myfuelpumpLogo from "@/assets/portfolio-logos/myfuelpump.png";

const investments = [
  { company: "Relaxy", sector: "Healthcare", logo: relaxyLogo, website: "https://relaxy.com.bd/" },
  { company: "Shikho", sector: "EdTech", logo: shikhoLogo, website: "https://shikho.com/" },
  { company: "CholPori", sector: "EdTech", logo: cholporiLogo, website: "https://www.cholpori.com/" },
  { company: "Shomvob Technologies Ltd.", sector: "HR-tech", logo: shomvobLogo, website: "https://shomvob.com/" },
  { company: "BD Recycle Technologies Limited (BRTL)", sector: "Clean-tech", logo: brtlLogo, website: "https://brtlcenter.com/", invertLogo: true },
  { company: "Shondhibazar", sector: "Agriculture", logo: shondhibazarLogo, website: "https://shondhibazar.com/" },
  { company: "MyFuelPump", sector: "Energy", logo: myfuelpumpLogo, website: "https://myfuelpump.com/" },
];

const sectors = [
  { name: "Agriculture", icon: Sprout },
  { name: "Trade (Wholesale/Retail)", icon: ShoppingBag },
  { name: "Professional Services", icon: Briefcase },
  { name: "Mobility", icon: Truck },
  { name: "Manufacturing", icon: Factory },
  { name: "Construction & Real Estate", icon: Building2 },
];

const Portfolio = () => (
  <PageLayout
    gradient="investments"
    title="Investments"
    subtitle="Deploying capital across a diverse range of instruments, backing enterprises that generate commercial returns and measurable impact in underserved markets."
    heroImage={portfolioHero}
    heroAlt="Students in classroom holding up books"
  >
    <div className="space-y-24">

      <ScrollReveal>
        <section className="space-y-10">
          <h2 className="text-foreground/40 text-[11px] tracking-[0.25em] uppercase font-medium" style={{ fontFamily: "var(--font-body)" }}>Existing Investments</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6">
            {investments.map((inv) => (
              <button
                key={inv.company}
                type="button"
                onClick={() => openExternalLink(inv.website)}
                className="group relative h-full text-left bg-card/40 border border-border/20 rounded-2xl pt-8 px-8 pb-5 flex flex-col items-center justify-between gap-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_40px_-15px_hsl(var(--accent)/0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`Visit ${inv.company} website`}
              >
                <div className="flex-1 flex items-center justify-center w-full min-h-36">
                  {inv.logo ? (
                    <img
                      src={inv.logo}
                      alt={inv.company}
                      loading="lazy"
                      className={`h-24 w-auto max-w-[70%] mx-auto object-contain opacity-85 group-hover:opacity-100 transition-opacity duration-300${"invertLogo" in inv && inv.invertLogo ? " brightness-0 invert" : ""}`}
                    />
                  ) : (
                    <div className="h-24 w-24 rounded-xl bg-accent/10" />
                  )}
                </div>
                <div className="w-full min-h-[58px] shrink-0 flex items-center justify-between gap-3">
                  <span className="text-foreground text-sm leading-snug" style={{ fontFamily: "var(--font-body)" }}>{inv.company}</span>
                  <span className="shrink-0 text-[10px] tracking-[0.2em] uppercase text-foreground/50 bg-secondary/60 px-3 py-1 rounded-full border border-border/20" style={{ fontFamily: "var(--font-body)" }}>
                    {inv.sector}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="space-y-10">
          <h2 className="text-foreground/40 text-[11px] tracking-[0.25em] uppercase font-medium" style={{ fontFamily: "var(--font-body)" }}>Sector Focus</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sectors.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.name}
                  className="group flex items-center gap-5 bg-card/40 border border-border/20 rounded-2xl p-6 transition-all duration-300 hover:border-accent/40 hover:bg-card/60 hover:-translate-y-0.5"
                >
                  <div className="shrink-0 flex items-center justify-center h-12 w-12 rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent/20">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <span className="text-foreground/80 text-sm leading-snug" style={{ fontFamily: "var(--font-body)" }}>{s.name}</span>
                </div>
              );
            })}
          </div>
        </section>
      </ScrollReveal>
      {/* Nava is hidden for now. Restore the Link import and uncomment this section to show it again.
      <ScrollReveal>
        <section className="space-y-10">
          <h2 className="text-foreground/40 text-[11px] tracking-[0.25em] uppercase font-medium" style={{ fontFamily: "var(--font-body)" }}>Co-invest with us</h2>
          <Link to="/nava" className="nava-bridge">
            <span className="nava-bridge-label">NAVA CAPITAL NETWORK</span>
            <h3 className="nava-bridge-heading">Invest alongside BSV through NAVA.</h3>
            <p className="nava-bridge-copy">A private investor consortium that syndicates vetted, high-growth SMEs to members, with diligence and monitoring handled for you.</p>
            <span className="nava-bridge-button">Explore NAVA →</span>
          </Link>
        </section>
      </ScrollReveal>
      */}
    </div>
  </PageLayout>
);

export default Portfolio;

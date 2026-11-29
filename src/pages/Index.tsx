import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo-white-maroon.png";
import bsvLogo from "@/assets/bsv-logo-nav.png";
import PageTransition from "@/components/PageTransition";
import { shouldUseSolidHeader } from "@/components/siteHeader";

const navLinks = [
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Investments", path: "/portfolio" },
  { label: "Team", path: "/team" },
  { label: "Insights", path: "/insights" },
  { label: "Contact", path: "/contact" },
];

const Index = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const location = useLocation();
  const headerSolid = shouldUseSolidHeader(scrollY) || mobileOpen;

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fade + gently parallax the hero content out as the user scrolls away,
  // so the transition into the next section feels like a smooth cross-fade.
  const fadeDistance = typeof window !== "undefined" ? window.innerHeight * 0.6 : 600;
  const progress = Math.min(scrollY / fadeDistance, 1);
  const heroStyle = {
    opacity: 1 - progress,
    transform: `translateY(${scrollY * 0.25}px)`,
    willChange: "opacity, transform",
  } as const;

  return (
    <PageTransition>
      <div className="relative min-h-screen overflow-hidden">
        <img src={heroBg} alt="City skyline at golden hour" className="absolute inset-0 w-full h-full object-cover animate-ken-burns" width={1920} height={1080} decoding="async" fetchPriority="high" />
        <div className="absolute inset-0 bg-background/30" />
        {/* Soft gradient blend at the bottom edge so the hero dissolves into the next section */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-background/80 pointer-events-none" />
        <header className={`site-header site-header-home fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-20 flex items-center justify-between md:justify-center ${headerSolid ? "site-header--solid" : ""}`}>
          <Link
            to="/"
            className="site-header-home-logo absolute left-6 md:left-12 lg:left-20 flex items-center"
            aria-hidden={!headerSolid}
            tabIndex={headerSolid ? 0 : -1}
          >
            <img src={bsvLogo} alt="Beyond S Ventures" className="site-header-logo h-24 brightness-0 invert opacity-80 hover:opacity-100" />
          </Link>
          <div className="md:hidden" />
          <nav className="site-header-nav hidden md:flex items-center nav-pill rounded-full px-6 py-2 gap-6" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                  location.pathname === link.path
                    ? "nav-link-active"
                    : "text-foreground/60 hover:text-foreground/90"
                }`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-foreground/70 hover:text-foreground"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="home-mobile-navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>
        {mobileOpen && (
          <div id="home-mobile-navigation" className={`site-mobile-menu fixed inset-x-0 bottom-0 z-40 md:hidden flex flex-col px-6 pb-6 space-y-4 ${headerSolid ? "site-mobile-menu--solid" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`block text-sm tracking-[0.15em] uppercase transition-colors text-foreground/70 hover:text-foreground`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
        <div className="relative z-10 flex flex-col min-h-screen" style={heroStyle}>
          <div className="site-header-home-spacer" aria-hidden="true" />
          {/* Center vignette to make the white logo pop against the abstract background */}
          <div
            className="absolute inset-0 z-0 pointer-events-none"
            style={{
              background: "radial-gradient(circle at 50% 55%, rgba(26, 5, 16, 0.6) 0%, rgba(26, 5, 16, 0.25) 35%, rgba(26, 5, 16, 0) 65%)",
            }}
          />
          <main className="flex-1 flex flex-col items-center justify-center text-center px-6 relative z-10">
            <img
              src={logo}
              alt="Beyond S Ventures"
              className="opacity-0 animate-fade-up w-[280px] sm:w-[360px] md:w-[460px] lg:w-[560px]"
              style={{ filter: "drop-shadow(0 0 28px rgba(0, 0, 0, 0.65))" }}
            />
            <p className="opacity-0 animate-fade-up animate-delay-500 mt-8 text-foreground/60 text-xs sm:text-sm md:text-base tracking-[0.15em] uppercase whitespace-nowrap" style={{ fontFamily: "var(--font-body)" }}>
              Impact investing across the Global South
            </p>
          </main>
          <footer className="opacity-0 animate-fade-in animate-delay-800 px-6 md:px-12 lg:px-20 py-8 flex items-center justify-between">
            <span className="text-foreground/40 text-xs tracking-widest uppercase">BEYOND S VENTURES</span>
            <Link to="/contact" className="text-foreground/40 text-xs tracking-widest hover:text-foreground/70 hover:underline transition-colors">reach@beyonds.ventures</Link>
          </footer>
        </div>
      </div>
    </PageTransition>
  );
};

export default Index;

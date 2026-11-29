import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ReactNode, useEffect, useState, ReactElement } from "react";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import { shouldUseSolidHeader } from "@/components/siteHeader";
import bsvLogo from "@/assets/bsv-logo-nav.png";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.8, delay: 0.3 } },
};

const staggerContainer = {
  initial: {},
  animate: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const navLinks = [
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "INVESTMENTS", path: "/portfolio" },
  { label: "Team", path: "/team" },
  { label: "Insights", path: "/insights" },
  { label: "Contact", path: "/contact" },
];

const pageGradients = {
  about: "page-gradient-about",
  services: "page-gradient-services",
  investments: "page-gradient-investments",
  contact: "page-gradient-contact",
  team: "page-gradient-team",
  insights: "page-gradient-insights",
} as const;

interface PageLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  titlePrefix?: ReactNode;
  heroImage?: string;
  heroAlt?: string;
  backgroundColor?: string;
  gradient?: keyof typeof pageGradients;
  headerExtra?: ReactNode;
  /** Retain the shared header while the page supplies full-width content and footer. */
  bare?: boolean;
  /** Like bare, but keeps the standard nav breakpoints and the shared footer. */
  bareContent?: boolean;
}

const PageLayout = ({ children, title, subtitle, titlePrefix, heroImage, heroAlt, backgroundColor, gradient, headerExtra, bare = false, bareContent = false }: PageLayoutProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() => shouldUseSolidHeader(window.scrollY));
  const location = useLocation();
  const headerSolid = isScrolled || mobileOpen;

  useEffect(() => {
    const onScroll = () => setIsScrolled(shouldUseSolidHeader(window.scrollY));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <PageTransition>
      <div className={`min-h-screen bg-background text-foreground ${gradient ? pageGradients[gradient] : ""}`} style={backgroundColor ? { background: backgroundColor } : undefined}>
        {/* Hero Section - full bleed like sajida.org */}
        {heroImage ? (
          <div className="relative h-[50vh] sm:h-[70vh] min-h-[350px] sm:min-h-[500px] overflow-hidden">
            {/* Masked hero: image fades to fully transparent at the bottom so the
                page background/gradient shows through with no visible seam. */}
            <div
              className="absolute inset-0"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 45%, rgba(0,0,0,0.75) 68%, rgba(0,0,0,0.35) 86%, rgba(0,0,0,0) 100%)",
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 45%, rgba(0,0,0,0.75) 68%, rgba(0,0,0,0.35) 86%, rgba(0,0,0,0) 100%)",
              }}
            >
              <motion.img
                src={heroImage}
                alt={heroAlt || title}
                className="absolute inset-0 w-full h-full object-cover"
                width={1920}
                height={800}
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
              {/* Legibility scrim, masked together with the image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/25" />
            </div>

            {/* Nav over hero */}
            <header className={`site-header fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-20 py-6 flex items-center justify-center ${headerSolid ? "site-header--solid" : ""}`}>
              <Link
                to="/"
                className="absolute left-6 md:left-12 lg:left-20 flex items-center"
              >
                <img src={bsvLogo} alt="Beyond S Ventures" className="site-header-logo h-24 brightness-0 invert opacity-80 hover:opacity-100 transition-opacity" />
              </Link>
              <nav className={`site-header-nav ${bare ? "hidden xl:flex" : "hidden md:flex"} items-center nav-pill rounded-full px-6 py-2 gap-6`} aria-label="Main navigation">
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
              <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="absolute right-6 md:right-12 lg:right-20 md:hidden text-white/70 hover:text-white" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="site-mobile-navigation">
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              {headerExtra && <div className="site-header-extra absolute right-6 md:right-12 lg:right-20 top-1/2 -translate-y-1/2 hidden md:block">{headerExtra}</div>}
            </header>

            {/* Mobile Nav */}
            {mobileOpen && (
              <div id="site-mobile-navigation" className={`site-mobile-menu fixed inset-x-0 bottom-0 z-40 ${bare ? "xl:hidden" : "md:hidden"} flex flex-col px-6 pb-6 space-y-4 ${headerSolid ? "site-mobile-menu--solid" : ""}`}>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block text-sm tracking-[0.15em] uppercase transition-colors ${
                      location.pathname === link.path
                        ? "text-white"
                        : "text-white/50"
                    }`}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            {/* Hero Text */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 z-10 px-6 md:px-12 lg:px-20 pb-16"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <div className="max-w-4xl">
                <motion.h1
                  variants={fadeUp}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-wide text-white mb-6"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {title}
                </motion.h1>
                {subtitle && (
                  <motion.p
                    variants={fadeUp}
                    className="text-white/70 text-base md:text-lg leading-relaxed max-w-2xl"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {subtitle}
                  </motion.p>
                )}
              </div>
            </motion.div>
          </div>
        ) : (
          <>
            <header className={`site-header fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-20 py-6 flex items-center justify-center ${headerSolid ? "site-header--solid" : ""}`}>
              <Link
                to="/"
                className="absolute left-6 md:left-12 lg:left-20 flex items-center"
              >
                <img src={bsvLogo} alt="Beyond S Ventures" className={`site-header-logo h-24 transition-opacity ${backgroundColor || gradient || bare ? "brightness-0 invert opacity-90 hover:opacity-100" : "opacity-60 hover:opacity-100"}`} />
              </Link>
              <nav className={`site-header-nav ${bare ? "hidden xl:flex" : "hidden md:flex"} items-center nav-pill rounded-full px-6 py-2 gap-6`} aria-label="Main navigation">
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
              <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className={`absolute right-6 md:right-12 lg:right-20 ${bare ? "xl:hidden" : "md:hidden"} text-foreground/60 hover:text-foreground`} aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="site-mobile-navigation">
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              {headerExtra && <div className="site-header-extra absolute right-6 md:right-12 lg:right-20 top-1/2 -translate-y-1/2 hidden md:block">{headerExtra}</div>}
            </header>
            {mobileOpen && (
              <div id="site-mobile-navigation" className={`site-mobile-menu fixed inset-x-0 bottom-0 z-40 ${bare ? "xl:hidden" : "md:hidden"} flex flex-col px-6 pb-6 space-y-4 ${headerSolid ? "site-mobile-menu--solid" : ""}`}>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block text-sm tracking-[0.15em] uppercase transition-colors ${
                      location.pathname === link.path
                        ? "text-foreground"
                        : "text-foreground/40"
                    }`}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
            {!bare && !bareContent && <>
            <motion.div
              className="px-6 md:px-12 lg:px-20 pt-40 md:pt-44 pb-12 md:pb-16 max-w-6xl mx-auto"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {titlePrefix}
              <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-6" style={{ fontFamily: "var(--font-display)" }}>{title}</motion.h1>
              {subtitle && <motion.p variants={fadeUp} className="text-foreground/50 text-base md:text-lg leading-relaxed max-w-2xl" style={{ fontFamily: "var(--font-body)" }}>{subtitle}</motion.p>}
            </motion.div>
            <div className="mx-6 md:mx-12 lg:mx-20 border-t border-border/20" />
            </>}
          </>
        )}

        {/* Content */}
        {bare || bareContent ? children : <motion.main
          className="px-6 md:px-12 lg:px-20 py-16 md:py-20 max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {children}
        </motion.main>}

        {/* Footer */}
        {!bare && <motion.footer
          className="px-6 md:px-12 lg:px-20 py-8 border-t border-border/10 flex flex-col md:flex-row items-center justify-between gap-4"
          variants={fadeIn}
          initial="initial"
          animate="animate"
        >
          <span className="text-foreground/30 text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-body)" }}>
            Beyond S Ventures
          </span>
          <Link
            to="/contact"
            className="text-foreground/30 text-xs tracking-widest hover:text-foreground/60 hover:underline transition-colors"
            style={{ fontFamily: "var(--font-body)" }}
          >
            reach@beyonds.ventures
          </Link>
        </motion.footer>}
      </div>
    </PageTransition>
  );
};

export default PageLayout;

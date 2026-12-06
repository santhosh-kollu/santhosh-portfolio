import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Magnetic from './Magnetic';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({ activeSection, scrollProgress, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? 'border-b border-ivory/10 bg-void/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Monogram SK */}
          <Magnetic strength={0.3}>
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              aria-label="Santhosh Kollu Home"
              className="group flex items-center gap-3"
              data-cursor-text="TOP"
            >
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-charcoal/80 transition-colors duration-300 group-hover:border-acid group-hover:bg-acid/10">
                <span className="font-display text-sm font-extrabold tracking-wider text-ivory transition-colors group-hover:text-acid">
                  {PERSONAL_INFO.monogram}
                </span>
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-acid shadow-[0_0_8px_#7DD3FC]" />
              </div>
              <div className="hidden sm:block">
                <span className="block font-mono text-[10px] tracking-[0.22em] text-mist uppercase">
                  SANTHOSH KOLLU
                </span>
                <span className="block font-mono text-[9px] tracking-[0.18em] text-acid/80 uppercase">
                  AI · SWE
                </span>
              </div>
            </a>
          </Magnetic>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            <div className="flex items-center gap-1 rounded-full border border-ivory/10 bg-charcoal/55 px-2 py-1.5 backdrop-blur-md">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <Magnetic key={item.href} strength={0.25}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`relative rounded-full px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.16em] transition-colors duration-300 ${
                        isActive
                          ? 'text-void'
                          : 'text-mist hover:text-ivory'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-acid"
                        />
                      )}
                      {item.label}
                    </a>
                  </Magnetic>
                );
              })}
            </div>
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Magnetic strength={0.28} className="hidden md:block">
              <a
                href={PERSONAL_INFO.resumePath}
                download="Kollu_Santhosh_Resume.pdf"
                className="group inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-charcoal/70 px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-ivory uppercase transition-all duration-300 hover:border-acid hover:bg-acid hover:text-void"
                data-cursor-text="CV"
              >
                <span>RESUME</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 bg-charcoal/80 text-ivory transition-colors hover:border-acid hover:text-acid lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Continuous Scroll Progress Hairline */}
        <div className="h-[1px] w-full bg-ivory/5">
          <div
            className="h-full bg-gradient-to-r from-acid via-acid to-ivory transition-[width] duration-75"
            style={{ width: `${Math.min(Math.max(scrollProgress * 100, 0), 100)}%` }}
          />
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-void/95 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex items-baseline justify-between border-b border-ivory/10 py-3 font-display text-3xl font-bold tracking-tight text-ivory transition-colors hover:text-acid"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-mist">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href={PERSONAL_INFO.resumePath}
                download="Kollu_Santhosh_Resume.pdf"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-acid py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-void uppercase"
              >
                Download Resume PDF
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex items-center justify-between font-mono text-[11px] text-mist">
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-acid">
                  {PERSONAL_INFO.email}
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-acid"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

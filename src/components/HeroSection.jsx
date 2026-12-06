import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import HeroCanvas3D from './HeroCanvas3D';
import Magnetic from './Magnetic';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function HeroSection({ isEntered, entryProgressRef, onNavigate }) {
  const sectionRef = useRef(null);
  const [clockText, setClockText] = useState('');
  const [liveFrame, setLiveFrame] = useState(108);

  // Live Digital Clock (Amaravati / IST)
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: PERSONAL_INFO.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setClockText(formatted);
      } catch {
        const now = new Date();
        setClockText(now.toTimeString().slice(0, 8));
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // GSAP staggered entrance once preloader curtains start opening
  useEffect(() => {
    if (!isEntered || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal-word',
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.09,
          ease: 'power4.out',
        }
      );

      gsap.fromTo(
        '.hero-fade-up',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          delay: 0.2,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isEntered]);

  const taglineWords = PERSONAL_INFO.tagline.split(' ');

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-void bg-editorial-grid px-5 pb-10 pt-28 sm:px-8 lg:px-12"
    >
      {/* Cool Showroom Volumetric Spotlight Stage */}
      <div
        aria-hidden="true"
        className="showroom-beams pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial-acid opacity-80 blur-3xl"
      />

      {/* Continuous WebGL 3D Neural Core */}
      <HeroCanvas3D
        entryProgressRef={entryProgressRef}
        onFrameTick={(f) => setLiveFrame(108 + f)}
      />

      {/* Top HUD Metadata Row */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-b border-ivory/10 pb-5">
        {/* Availability Indicator */}
        <div className="hero-fade-up flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-acid" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-ivory/90 uppercase">
            {PERSONAL_INFO.availability.status}
          </span>
        </div>

        {/* Live Frame Stream & Digital Clock */}
        <div className="hero-fade-up flex items-center gap-6 font-mono text-[11px] tracking-[0.18em] text-mist uppercase">
          <span className="hidden items-center gap-2 sm:inline-flex">
            <span className="text-acid">FRM</span>
            <span className="tabular-nums text-ivory/80">
              {String(liveFrame).padStart(5, '0')}
            </span>
            <span className="text-ivory/30">// LIVE</span>
          </span>
          <div className="flex items-center gap-2 rounded-full border border-ivory/10 bg-charcoal/60 px-3.5 py-1.5 backdrop-blur-md">
            <span className="text-mist">AMARAVATI · IN</span>
            <span className="text-ivory/25">|</span>
            <span className="tabular-nums font-semibold text-acid">{clockText || '00:00:00'}</span>
          </div>
        </div>
      </div>

      {/* Center Oversized Editorial Typography */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col items-center py-10 text-center">
        <div className="hero-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-acid/25 bg-acid/5 px-4 py-1.5 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-acid" />
          <span className="font-mono text-[10px] font-medium tracking-[0.24em] text-acid uppercase sm:text-[11px]">
            {PERSONAL_INFO.roleLine}
          </span>
        </div>

        {/* Split Oversized Display Title */}
        <h1 className="w-full select-none">
          <span className="sr-only">
            {PERSONAL_INFO.fullName} — {PERSONAL_INFO.roleLine}
          </span>
          <div className="flex flex-col items-center justify-center leading-[0.88] tracking-[-0.04em]">
            <div className="overflow-y-hidden px-3 py-1">
              <span className="hero-reveal-word block whitespace-nowrap font-display text-[clamp(2.1rem,8.6vw,7.8rem)] font-extrabold text-ivory">
                SAN
                <span className="text-stroke-acid transition-colors duration-500 hover:text-acid">
                  THOSH
                </span>
              </span>
            </div>
            <div className="mt-1 overflow-hidden px-2 sm:mt-2">
              <span className="hero-reveal-word block font-mono text-[10px] tracking-[0.34em] text-mist uppercase sm:text-sm sm:tracking-[0.42em]">
                KOLLU MOHITH NAGA SANTHOSH
              </span>
            </div>
          </div>
        </h1>

        {/* Animated Introductory Statement */}
        <p className="mt-8 max-w-2xl text-balance font-sans text-lg font-light leading-relaxed text-ivory/85 sm:text-2xl">
          {taglineWords.map((word, idx) => (
            <span key={idx} className="reveal-mask mr-[0.28em]">
              <span
                className={`hero-reveal-word inline-block ${
                  word.toLowerCase().includes('intelligent')
                    ? 'font-serif text-[1.18em] italic text-acid'
                    : ''
                }`}
              >
                {word}
              </span>
            </span>
          ))}
        </p>

        {/* Primary Actions */}
        <div className="hero-fade-up mt-10 flex flex-wrap items-center justify-center gap-4">
          <Magnetic strength={0.3}>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('#projects');
              }}
              data-cursor-text="WORK"
              className="group inline-flex items-center gap-3 rounded-full bg-acid px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-void uppercase transition-all duration-300 hover:shadow-[0_0_32px_rgba(125,211,252,0.45)]"
            >
              <span>EXPLORE PROJECTS</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>

          <Magnetic strength={0.3}>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('#contact');
              }}
              data-cursor-text="TALK"
              className="inline-flex items-center gap-3 rounded-full border border-ivory/20 bg-charcoal/60 px-7 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-ivory uppercase backdrop-blur-md transition-all duration-300 hover:border-acid hover:text-acid"
            >
              <span>INITIATE CONTACT</span>
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Bottom Scroll Cue & Coordinates */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between border-t border-ivory/10 pt-5">
        <div className="hero-fade-up hidden font-mono text-[10px] tracking-[0.22em] text-mist/80 uppercase sm:block">
          <span className="block text-ivory/70">16.5062° N · 80.6480° E</span>
          <span>B.TECH CSE (AI) · AMRITA VISHWA VIDYAPEETHAM</span>
        </div>

        <Magnetic strength={0.25}>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) onNavigate('#about');
            }}
            aria-label="Scroll to About Section"
            className="hero-fade-up group flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-mist uppercase transition-colors hover:text-acid"
          >
            <span>SCROLL TO DISCOVER</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:text-void">
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </span>
          </a>
        </Magnetic>

        <div className="hero-fade-up hidden font-mono text-[10px] tracking-[0.22em] text-mist/80 uppercase md:block">
          <span>SCROLL PHYSICS · GSAP + LENIS</span>
        </div>
      </div>
    </section>
  );
}

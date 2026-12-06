import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Sparkles } from 'lucide-react';
import { LEADERSHIP_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function LeadershipSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.leadership-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="leadership"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-ivory/10 bg-void px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      {/* Subtle Asymmetric Ambient Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-acid/10 blur-[150px]"
      />

      <div className="mx-auto max-w-[1440px]">
        {/* Section Index */}
        <div className="leadership-reveal mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-ivory/10 pb-5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-acid uppercase">
            <span>05</span>
            <span className="h-[1px] w-8 bg-acid/60" />
            <span>LEADERSHIP &amp; OUTREACH</span>
          </div>
          <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-mist uppercase">
            <Users className="h-3.5 w-3.5 text-acid" />
            COMMUNITY ARCHITECTURE
          </span>
        </div>

        {/* Oversized Editorial Lead Statement */}
        <div className="leadership-reveal mb-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-ivory sm:text-5xl md:text-6xl">
              Beyond Code:
              <br />
              <span className="font-serif text-[1.08em] font-normal italic text-acid">
                Leading People
              </span>{' '}
              &amp; Campus Scale.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm font-light leading-relaxed text-mist sm:text-base">
              Engineering great software requires alignment, communication, and execution under
              pressure—muscles honed daily as an Outreach Member on the College Student Council.
            </p>
          </div>
        </div>

        {/* Editorial Leadership Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {LEADERSHIP_DATA.map((item, idx) => (
            <article
              key={item.role}
              className="leadership-reveal group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-ivory/15 bg-gradient-to-br from-charcoal/80 to-obsidian p-7 transition-all duration-500 hover:border-acid/45 sm:p-10"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-acid uppercase">
                    <Sparkles className="h-3 w-3" />
                    {item.period}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-ivory sm:text-3xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs tracking-[0.14em] text-mist uppercase">
                    {item.organization}
                  </p>
                </div>

                {/* Big Editorial Metric Callout */}
                <div className="shrink-0 text-right">
                  <span className="block font-display text-4xl font-extrabold leading-none text-acid sm:text-5xl">
                    {item.metric}
                  </span>
                  <span className="mt-1 block font-mono text-[9px] tracking-[0.16em] text-mist uppercase">
                    {item.metricLabel}
                  </span>
                </div>
              </div>

              <p className="mt-6 text-sm font-light leading-relaxed text-ivory/85 sm:text-base">
                {item.summary}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-ivory/10 pt-5">
                {item.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm font-light text-mist"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-acid" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 right-5 select-none font-display text-8xl font-extrabold text-ivory/[0.03]"
              >
                0{idx + 1}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

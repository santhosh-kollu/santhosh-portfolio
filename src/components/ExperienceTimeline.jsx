import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Compass,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { CERTIFICATIONS_LIST, TIMELINE_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const TYPE_META = {
  Education: { icon: BookOpen, accent: 'text-ivory border-ivory/25 bg-ivory/5' },
  Certification: { icon: Award, accent: 'text-acid border-acid/35 bg-acid/10' },
  Achievement: { icon: Trophy, accent: 'text-acid border-acid/35 bg-acid/10' },
  Leadership: { icon: Compass, accent: 'text-ivory border-ivory/25 bg-ivory/5' },
};

const FILTERS = ['All', 'Education', 'Certification', 'Achievement', 'Leadership'];
const CERT_GROUPS = ['All', 'Cloud & Data', 'AI & Data Science', 'UX & Design', 'IBM Full Stack'];

export default function ExperienceTimeline() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const [filter, setFilter] = useState('All');
  const [certGroup, setCertGroup] = useState('All');

  const items =
    filter === 'All'
      ? TIMELINE_DATA
      : TIMELINE_DATA.filter((item) => item.type === filter);

  const filteredCerts =
    certGroup === 'All'
      ? CERTIFICATIONS_LIST
      : CERTIFICATIONS_LIST.filter((cert) => cert.group === certGroup);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-track',
              start: 'top 75%',
              end: 'bottom 75%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        '.timeline-item-card',
        { x: 24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.timeline-track',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-ivory/10 bg-obsidian px-5 py-24 sm:px-8 md:py-36 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-ivory/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-acid uppercase">
              <span>04</span>
              <span className="h-[1px] w-8 bg-acid/60" />
              <span>CREDENTIALS &amp; TRAJECTORY</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-none tracking-tight text-ivory sm:text-5xl md:text-6xl">
              Education, Certifications
              <br />
              <span className="text-stroke-ivory">&amp; Milestones.</span>
            </h2>
          </div>

          {/* Timeline Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-all ${
                  filter === cat
                    ? 'border-acid bg-acid font-semibold text-void'
                    : 'border-ivory/15 bg-charcoal/50 text-mist hover:border-ivory/35 hover:text-ivory'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Vertical Timeline Track */}
        <div className="timeline-track relative ml-3 pl-8 sm:ml-6 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 w-[1px] bg-ivory/10"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-gradient-to-b from-acid via-indigoGlow to-ivory/40 shadow-[0_0_12px_rgba(125,211,252,0.45)]"
          />

          <div className="space-y-6">
            {items.map((item) => {
              const meta = TYPE_META[item.type] || TYPE_META.Education;
              const Icon = meta.icon;

              return (
                <div
                  key={item.id}
                  className="timeline-item-card group relative rounded-2xl border border-ivory/10 bg-charcoal/50 p-6 transition-all duration-300 hover:border-acid/45 hover:bg-charcoal/85 sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[41px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-acid bg-void transition-transform duration-300 group-hover:scale-125 sm:-left-[57px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                  </span>

                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase ${meta.accent}`}
                        >
                          <Icon className="h-3 w-3" />
                          {item.type}
                        </span>
                        <span className="font-mono text-xs tracking-[0.16em] text-mist uppercase">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-ivory transition-colors group-hover:text-acid sm:text-2xl">
                        {item.title}
                      </h3>

                      <p className="font-sans text-sm font-medium text-ivory/80">
                        {item.organization}
                        <span className="mx-2 text-ivory/25">·</span>
                        <span className="font-light text-mist">{item.location}</span>
                      </p>
                    </div>

                    {item.badge && (
                      <span className="w-fit shrink-0 rounded-full border border-ivory/15 bg-void/75 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-ivory/85 uppercase">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 max-w-3xl text-sm font-light leading-relaxed text-mist sm:text-base">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* VERIFIED CERTIFICATIONS ARCHIVE (All 17 Certificates) */}
        <div id="certifications" className="mt-24 border-t border-ivory/10 pt-16">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] text-acid uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>VERIFIED CREDENTIAL VAULT ({CERTIFICATIONS_LIST.length})</span>
              </div>
              <h3 className="font-display text-3xl font-extrabold tracking-tight text-ivory sm:text-4xl">
                Industry &amp; Specialization{' '}
                <span className="font-serif font-normal italic text-acid">
                  Certifications
                </span>
              </h3>
            </div>

            {/* Issuer / Domain Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CERT_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setCertGroup(group)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase transition-all ${
                    certGroup === group
                      ? 'border-acid bg-acid font-semibold text-void'
                      : 'border-ivory/15 bg-charcoal/50 text-mist hover:border-ivory/35 hover:text-ivory'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert) => (
              <div
                key={cert.id}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid/45 ${
                  cert.featured
                    ? 'border-acid/25 bg-gradient-to-br from-charcoal/85 to-void'
                    : 'border-ivory/10 bg-charcoal/45 hover:bg-charcoal/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-ivory/10 bg-void/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-acid uppercase">
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-mist uppercase">
                      {cert.date}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-base font-bold leading-snug text-ivory transition-colors group-hover:text-acid sm:text-lg">
                    {cert.title}
                  </h4>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-ivory/10 pt-3.5">
                  <span className="truncate font-mono text-[10px] tracking-wider text-mist/85">
                    ID: {cert.credentialId}
                  </span>

                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold tracking-[0.15em] text-acid uppercase transition-colors hover:text-ivory"
                    >
                      <span>VERIFY</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] tracking-[0.14em] text-mist/60 uppercase">
                      VERIFIED
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

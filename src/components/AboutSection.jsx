import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, MapPin, Sparkles } from 'lucide-react';
import { ABOUT_DATA, PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const [statCounts, setStatCounts] = useState(() => ABOUT_DATA.stats.map(() => 0));
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Mask reveal for portrait
      gsap.fromTo(
        '.about-portrait-mask',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: '.about-portrait-mask',
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Staggered text blocks
      gsap.fromTo(
        '.about-stagger',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );

      // Animated counters
      const counterTrigger = ScrollTrigger.create({
        trigger: '.about-stats-grid',
        start: 'top 84%',
        once: true,
        onEnter: () => {
          ABOUT_DATA.stats.forEach((stat, idx) => {
            const obj = { val: 0 };
            gsap.to(obj, {
              val: stat.value,
              duration: 1.8,
              ease: 'power3.out',
              onUpdate: () => {
                setStatCounts((prev) => {
                  const next = [...prev];
                  next[idx] = obj.val;
                  return next;
                });
              },
              onComplete: () => {
                setStatCounts((prev) => {
                  const next = [...prev];
                  next[idx] = stat.value;
                  return next;
                });
              },
            });
          });
        },
      });

      return () => counterTrigger.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePortraitMove = (e) => {
    if (!portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-ivory/10 bg-void px-5 py-24 sm:px-8 md:py-36 lg:px-12"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-acid/10 blur-[140px]"
      />

      <div className="mx-auto max-w-[1440px]">
        {/* Section Index Header */}
        <div className="about-stagger mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-ivory/10 pb-5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-acid uppercase">
            <span>01</span>
            <span className="h-[1px] w-8 bg-acid/60" />
            <span>ABOUT / ARCHITECT PROFILE</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.18em] text-mist uppercase">
            AI · DEEP LEARNING · SOFTWARE ENGINEERING
          </span>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline + Bio + Stats */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h2 className="about-stagger font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-ivory sm:text-6xl xl:text-7xl">
                {ABOUT_DATA.headline}
                <br />
                <span className="font-serif text-[1.08em] font-normal italic text-acid">
                  {ABOUT_DATA.headlineAccent}
                </span>
              </h2>

              <div className="mt-8 space-y-5 text-base font-light leading-relaxed text-ivory/80 sm:text-lg">
                {ABOUT_DATA.paragraphs.map((para, index) => (
                  <p key={index} className="about-stagger max-w-2xl">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Animated Statistics Grid */}
            <div className="about-stats-grid mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ABOUT_DATA.stats.map((stat, idx) => {
                const formatted =
                  stat.decimals > 0
                    ? statCounts[idx].toFixed(stat.decimals)
                    : Math.round(statCounts[idx]);
                return (
                  <div
                    key={stat.label}
                    className="group relative overflow-hidden rounded-2xl border border-ivory/10 bg-charcoal/60 p-5 transition-all duration-300 hover:border-acid/50 hover:bg-charcoal"
                  >
                    <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-acid/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="font-display text-3xl font-extrabold tabular-nums text-ivory sm:text-4xl">
                      {formatted}
                      <span className="text-acid">{stat.suffix}</span>
                    </div>
                    <p className="mt-2 font-sans text-xs font-medium text-ivory/90">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] tracking-wider text-mist uppercase">
                      {stat.sublabel}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Art-Directed Portrait Frame */}
          <div className="lg:col-span-5">
            <div
              ref={portraitRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
              className="group relative mx-auto max-w-md transition-transform duration-300 ease-out lg:ml-auto lg:mr-0"
              data-cursor-text="SANTHOSH"
            >
              {/* Outer Technical Frame */}
              <div className="relative overflow-hidden rounded-3xl border border-ivory/15 bg-charcoal p-3 shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
                {/* Corner Reticles */}
                <span className="pointer-events-none absolute left-3 top-3 z-20 h-3 w-3 border-l-2 border-t-2 border-acid" />
                <span className="pointer-events-none absolute right-3 top-3 z-20 h-3 w-3 border-r-2 border-t-2 border-acid" />
                <span className="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-b-2 border-l-2 border-acid" />
                <span className="pointer-events-none absolute bottom-3 right-3 z-20 h-3 w-3 border-b-2 border-r-2 border-acid" />

                {/* Clipped Image Container */}
                <div className="about-portrait-mask relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-obsidian">
                  <img
                    src={PERSONAL_INFO.portraitPath}
                    alt={`${PERSONAL_INFO.fullName} — AI Developer & Software Engineer`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top brightness-[0.95] contrast-[1.06] saturate-[0.92] transition-all duration-700 group-hover:scale-[1.03] group-hover:saturate-[1.05]"
                  />
                  {/* Editorial Dark Vignette & Studio Tone Integration */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/15 to-transparent opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_0_65px_rgba(8,8,8,0.65)]"
                  />

                  {/* Bottom Floating Metadata */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between rounded-xl border border-ivory/15 bg-void/75 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] text-acid uppercase">
                        AI &amp; SWE BUILDER
                      </p>
                      <p className="mt-0.5 font-sans text-sm font-semibold text-ivory">
                        Kollu Santhosh
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-mist">
                      <MapPin className="h-3 w-3 text-acid" />
                      <span>Amaravati</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle Editorial Caption */}
              <div className="mt-4 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.18em] text-mist/70 uppercase">
                <span className="flex items-center gap-1.5">
                  <Cpu className="h-3 w-3 text-acid" />
                  B.Tech CSE · AI Specialization
                </span>
                <span>FIG 01 // PORTRAIT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Journey Horizontal Editorial Strip */}
        <div className="about-stagger mt-20 border-t border-ivory/10 pt-12">
          <div className="mb-8 flex items-center justify-between">
            <span className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-mist uppercase">
              <Sparkles className="h-3.5 w-3.5 text-acid" />
              EVOLUTION TIMELINE
            </span>
            <span className="font-mono text-[11px] text-mist/60">2023 — PRESENT</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {ABOUT_DATA.journeyMilestones.map((item, i) => (
              <div
                key={item.year}
                className="group relative rounded-2xl border border-ivory/10 bg-charcoal/40 p-6 transition-all duration-300 hover:border-acid/40 hover:bg-charcoal/80"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-extrabold text-acid">
                    {item.year}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-mist/60">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-sans text-base font-semibold text-ivory">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-mist">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

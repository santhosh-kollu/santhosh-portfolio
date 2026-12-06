import { forwardRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS_DATA } from '../data/portfolioData';

const MARQUEE_TOKENS = [
  'DEEP LEARNING',
  'GRAD-CAM EXPLAINABILITY',
  'COMPUTER VISION',
  'PYTORCH',
  'TENSORFLOW',
  'OPENCV',
  'FLASK REST APIS',
  'REACT ARCHITECTURE',
  'SQL DATA ENGINEERING',
  'CLAHE & DULLRAZOR',
];

const SkillCard = forwardRef(function SkillCard({ skill }, ref) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="group relative overflow-hidden rounded-2xl border border-ivory/10 bg-charcoal/55 p-6 transition-colors duration-300 hover:border-acid/45"
    >
      {/* Dynamic Cursor Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(125, 211, 252, 0.14), transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex items-start justify-between">
        {/* Glowing Glyph Icon */}
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-ivory/15 bg-obsidian font-display text-base font-extrabold tracking-tight text-ivory transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:text-void group-hover:shadow-[0_0_24px_rgba(125,211,252,0.45)]">
          {skill.glyph}
        </div>

        <span className="rounded-full border border-ivory/10 bg-void/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-mist uppercase transition-colors group-hover:border-acid/40 group-hover:text-acid">
          {skill.tag}
        </span>
      </div>

      <div className="relative z-10 mt-6">
        <h3 className="font-display text-xl font-bold tracking-tight text-ivory transition-colors group-hover:text-acid">
          {skill.name}
        </h3>
        <p className="mt-2 text-sm font-light leading-relaxed text-mist">
          {skill.summary}
        </p>
      </div>
    </motion.div>
  );
});

export default function TechStackSection() {
  const [activeCat, setActiveCat] = useState('all');

  const filtered =
    activeCat === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((item) => item.category === activeCat);

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-ivory/10 bg-obsidian px-5 py-24 sm:px-8 md:py-36 lg:px-12"
    >
      {/* Infinite Kinetic Capability Ribbon */}
      <div className="mb-16 overflow-hidden border-y border-ivory/10 bg-charcoal/30 py-3.5">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
            <span
              key={idx}
              className="flex items-center gap-8 font-mono text-xs tracking-[0.26em] text-mist/80 uppercase"
            >
              <span>{token}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-acid" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-ivory/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-acid uppercase">
              <span>02</span>
              <span className="h-[1px] w-8 bg-acid/60" />
              <span>TECHNICAL ARSENAL</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-none tracking-tight text-ivory sm:text-5xl md:text-6xl">
              Engines, Frameworks
              <br />
              <span className="text-stroke-ivory">&amp; Precision Tools.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm font-light leading-relaxed text-mist sm:text-base">
              A focused stack spanning neural computer vision, full-stack software
              engineering, and cloud data workflows. Filter by domain to inspect capabilities.
            </p>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          <div className="mr-2 hidden items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-mist uppercase sm:flex">
            <Cpu className="h-3.5 w-3.5 text-acid" />
            <span>FILTER:</span>
          </div>
          {SKILL_CATEGORIES.map((cat) => {
            const active = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`relative rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? 'border-acid text-void'
                    : 'border-ivory/15 bg-charcoal/50 text-mist hover:border-ivory/35 hover:text-ivory'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-acid"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Technology Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Eye,
  Github,
  Layers,
  Sparkles,
  X,
  Activity,
  CreditCard,
} from 'lucide-react';
import Magnetic from './Magnetic';
import { PROJECTS_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Interactive Visual Preview for Project 01: Grad-CAM Saliency Map
 */
function GradCamVisual({ interactive = false }) {
  const [layer, setLayer] = useState('gradcam'); // 'raw' | 'clahe' | 'gradcam'
  const [modelMode, setModelMode] = useState('efficientnet'); // 'efficientnet' | 'resnet'

  const stats =
    modelMode === 'efficientnet'
      ? { name: 'EfficientNet-B0', acc: '90.48%', prec: '94.29%', size: '5.6× Smaller' }
      : { name: 'ResNet50', acc: '90.48%', prec: '91.10%', size: 'Baseline (1×)' };

  return (
    <div className="relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-ivory/10 bg-[#0A0B0D] p-5 sm:p-7">
      {/* Subtle Diagnostic Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(125,211,252,0.1),transparent_65%)]"
      />

      {/* Top Diagnostic Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-acid uppercase">
          <span className="h-2 w-2 rounded-full bg-acid animate-pulse" />
          <span>XAI DIAGNOSTIC VIEWPORT · 7-CLASS CNN</span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-ivory/10 bg-void/80 p-1">
          {['raw', 'clahe', 'gradcam'].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setLayer(mode)}
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors ${
                layer === mode
                  ? 'bg-acid font-semibold text-void'
                  : 'text-mist hover:text-ivory'
              }`}
            >
              {mode === 'raw' ? 'Input' : mode === 'clahe' ? 'CLAHE' : 'Grad-CAM'}
            </button>
          ))}
        </div>
      </div>

      {/* Central Synthetic Lesion + Heatmap Canvas */}
      <div className="relative my-6 flex items-center justify-center">
        <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-ivory/15 bg-obsidian shadow-[inset_0_0_50px_rgba(0,0,0,0.9)] sm:h-60 sm:w-60">
          {/* Concentric Scanner Rings */}
          <div className="absolute inset-3 rounded-full border border-dashed border-ivory/10 animate-[spin_28s_linear_infinite]" />
          <div className="absolute inset-8 rounded-full border border-acid/20 animate-[spin_18s_linear_infinite_reverse]" />

          {/* Simulated Dermatoscopic Tissue Base */}
          <div
            className={`relative h-32 w-32 rounded-full transition-all duration-500 sm:h-36 sm:w-36 ${
              layer === 'clahe' ? 'contrast-150 saturate-125' : ''
            }`}
            style={{
              background:
                'radial-gradient(circle at 46% 48%, #5b3329 0%, #3d211b 42%, #1d1413 76%, #0b0b0d 100%)',
            }}
          >
            {/* DullRazor Artifact Hairlines shown only in Raw Input */}
            {layer === 'raw' && (
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
              >
                <path d="M12,24 Q45,42 88,18" stroke="#181210" strokeWidth="1.2" fill="none" />
                <path d="M18,78 Q55,54 84,72" stroke="#181210" strokeWidth="1.1" fill="none" />
              </svg>
            )}

            {/* Grad-CAM Saliency Heatmap Overlay */}
            <div
              className={`absolute inset-0 rounded-full transition-opacity duration-500 ${
                layer === 'gradcam' ? 'opacity-95' : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 48% 46%, rgba(125,211,252,0.95) 0%, rgba(251,146,60,0.75) 30%, rgba(244,63,94,0.52) 55%, rgba(99,102,241,0.28) 76%, transparent 90%)',
                mixBlendMode: 'screen',
                filter: 'blur(4px)',
              }}
            />

            {/* Target Bounding Crosshair */}
            <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-acid/80">
              <span className="absolute -top-5 left-0 whitespace-nowrap font-mono text-[9px] tracking-widest text-acid">
                CONF: 0.9429
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Model Switcher & Telemetry */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setModelMode('efficientnet')}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
              modelMode === 'efficientnet'
                ? 'border-acid/60 bg-acid/15 text-acid'
                : 'border-ivory/10 text-mist hover:text-ivory'
            }`}
          >
            EfficientNet-B0
          </button>
          <button
            type="button"
            onClick={() => setModelMode('resnet')}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
              modelMode === 'resnet'
                ? 'border-acid/60 bg-acid/15 text-acid'
                : 'border-ivory/10 text-mist hover:text-ivory'
            }`}
          >
            ResNet50
          </button>
        </div>

        <div className="flex items-center gap-4 font-mono text-[10px] text-mist">
          <span>
            ACC: <strong className="text-ivory">{stats.acc}</strong>
          </span>
          <span>
            PREC: <strong className="text-acid">{stats.prec}</strong>
          </span>
          {interactive && (
            <span className="hidden sm:inline">
              SIZE: <strong className="text-ivory">{stats.size}</strong>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Visual Preview for Project 02 & 03
 */
function SecondaryProjectVisual({ theme }) {
  const [flipped, setFlipped] = useState(false);

  if (theme === 'waveform') {
    const bars = [34, 62, 48, 88, 72, 95, 56, 78, 42, 85, 64, 92, 50, 74, 38, 66];
    return (
      <div className="relative flex h-60 w-full flex-col justify-between overflow-hidden rounded-2xl border border-ivory/10 bg-[#0A0B0D] p-5">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-mist uppercase">
          <span className="flex items-center gap-2 text-acid">
            <Activity className="h-3.5 w-3.5" />
            ASYNC SSE STREAM · WHISPER + GEMINI
          </span>
          <span>35m → &lt;4m</span>
        </div>

        <div className="flex h-24 items-end justify-between gap-1.5 px-2">
          {bars.map((height, i) => (
            <div
              key={i}
              className="w-full rounded-t-sm bg-gradient-to-t from-acid/25 via-acid/75 to-ivory transition-all duration-500 group-hover:brightness-125"
              style={{
                height: `${height}%`,
                animation: `pulse ${1.3 + (i % 4) * 0.35}s ease-in-out infinite alternate`,
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-ivory/10 pt-3 font-mono text-[10px] text-mist">
          <span>COMMENTARY TRANSCRIPT: SYNCED</span>
          <span className="text-acid">85–90% FASTER</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-60 w-full flex-col justify-between overflow-hidden rounded-2xl border border-ivory/10 bg-[#0A0B0D] p-5">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-mist uppercase">
        <span className="flex items-center gap-2 text-acid">
          <CreditCard className="h-3.5 w-3.5" />
          ELECTROHUB · 3D CARD-FLIP CHECKOUT
        </span>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="rounded-full border border-acid/40 bg-acid/10 px-2.5 py-0.5 text-[9px] text-acid hover:bg-acid hover:text-void"
        >
          {flipped ? 'FRONT' : 'FLIP CARD'}
        </button>
      </div>

      {/* Interactive 3D Card */}
      <div className="my-auto flex items-center justify-center">
        <div
          onClick={() => setFlipped((f) => !f)}
          className="relative h-28 w-60 cursor-pointer transition-transform duration-700 sm:w-64"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          <div
            className="absolute inset-0 flex flex-col justify-between rounded-xl border border-acid/35 bg-gradient-to-br from-graphite via-charcoal to-void p-4"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="flex items-center justify-between font-mono text-[9px] text-acid">
              <span>ELECTROHUB PAY</span>
              <span>12+ SKUS</span>
            </div>
            <div className="whitespace-nowrap font-mono text-xs tracking-[0.15em] text-ivory">
              4532 •••• •••• 8841
            </div>
          </div>

          <div
            className="absolute inset-0 flex flex-col justify-between rounded-xl border border-ivory/20 bg-charcoal p-4"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="h-5 w-full bg-void/90" />
            <div className="flex items-center justify-between font-mono text-[10px] text-mist">
              <span>LOCALSTORAGE CART</span>
              <span className="rounded bg-acid px-1.5 py-0.5 font-semibold text-void">
                CVV 409
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-ivory/10 pt-3 font-mono text-[10px] text-mist">
        <span>PERSISTENT CART ENGINE</span>
        <span className="text-acid">RESPONSIVE UI</span>
      </div>
    </div>
  );
}

/**
 * Interactive Project Inspection Modal (Prevents dead demo buttons when external demo URL isn't hosted)
 */
function ProjectPreviewModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-void/85 p-4 backdrop-blur-xl sm:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-ivory/15 bg-charcoal p-6 shadow-2xl sm:p-10"
        >
          <div className="flex items-start justify-between gap-4 border-b border-ivory/10 pb-6">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-acid uppercase">
                PROJECT {project.number} · {project.period}
              </span>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-ivory sm:text-3xl">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/15 bg-void text-ivory transition-colors hover:border-acid hover:text-acid"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6">
            {project.visualTheme === 'gradcam' ? (
              <GradCamVisual interactive />
            ) : (
              <SecondaryProjectVisual theme={project.visualTheme} />
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-ivory/10 bg-void/60 p-4"
              >
                <p className="font-mono text-[10px] tracking-[0.18em] text-mist uppercase">
                  {m.label}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-acid">
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            <h4 className="font-mono text-xs tracking-[0.2em] text-ivory/80 uppercase">
              KEY ENGINEERING HIGHLIGHTS
            </h4>
            <ul className="space-y-2.5 text-sm font-light leading-relaxed text-ivory/85">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-acid" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-6">
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-ivory/15 bg-void px-3 py-1 font-mono text-[11px] text-mist"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-acid px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.15em] text-void uppercase"
            >
              <Github className="h-4 w-4" />
              <span>VIEW ON GITHUB</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card-reveal',
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const primaryProject = PROJECTS_DATA[0];
  const secondaryProjects = PROJECTS_DATA.slice(1);

  const handleDemoAction = (project) => {
    if (project.liveDemoUrl) {
      window.open(project.liveDemoUrl, '_blank', 'noopener,noreferrer');
    } else {
      setSelectedProject(project);
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-ivory/10 bg-void px-5 py-24 sm:px-8 md:py-36 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-ivory/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-acid uppercase">
              <span>03</span>
              <span className="h-[1px] w-8 bg-acid/60" />
              <span>SELECTED WORKS</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-ivory sm:text-5xl md:text-6xl">
              Featured
              <span className="ml-3 font-serif text-[1.08em] font-normal italic text-acid">
                Intelligence
              </span>
              <br />
              &amp; Engineering.
            </h2>
          </div>

          <p className="max-w-md text-sm font-light leading-relaxed text-mist sm:text-base">
            Production-minded AI pipelines, explainable deep learning systems, and interactive
            software engineered from concept to deployment.
          </p>
        </div>

        {/* PROJECT 01 — DOMINANT FLAGSHIP SHOWCASE */}
        <article className="project-card-reveal group relative overflow-hidden rounded-3xl border border-ivory/15 bg-gradient-to-br from-charcoal/90 via-obsidian to-void p-6 transition-all duration-500 hover:border-acid/50 sm:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-acid/10 blur-[120px] transition-opacity duration-500 group-hover:opacity-100" />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Dominant Visual Preview */}
            <div className="lg:col-span-6" data-cursor-text="INSPECT">
              <GradCamVisual interactive />
            </div>

            {/* Editorial Copy & Metrics */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-4xl font-extrabold text-acid sm:text-5xl">
                      {primaryProject.number}
                    </span>
                    <span className="rounded-full border border-acid/30 bg-acid/10 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-acid uppercase">
                      FLAGSHIP CASE STUDY · {primaryProject.period}
                    </span>
                  </div>
                </div>

                <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-mist uppercase">
                  {primaryProject.category}
                </p>

                <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight text-ivory transition-colors group-hover:text-acid sm:text-3xl xl:text-4xl">
                  {primaryProject.title}
                </h3>

                <p className="mt-4 text-sm font-light leading-relaxed text-ivory/80 sm:text-base">
                  {primaryProject.description}
                </p>

                {/* Key Metrics Strip */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {primaryProject.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-ivory/10 bg-void/70 p-3.5"
                    >
                      <span className="block font-display text-lg font-extrabold text-ivory sm:text-2xl">
                        {metric.value}
                      </span>
                      <span className="mt-0.5 block font-mono text-[9px] tracking-[0.14em] text-mist uppercase">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {primaryProject.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-ivory/15 bg-charcoal/80 px-3 py-1 font-mono text-[11px] text-ivory/85"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-ivory/10 pt-6">
                <Magnetic strength={0.25}>
                  <button
                    type="button"
                    onClick={() => handleDemoAction(primaryProject)}
                    data-cursor-text="DEMO"
                    className="inline-flex items-center gap-2.5 rounded-full bg-acid px-6 py-3 font-mono text-xs font-semibold tracking-[0.16em] text-void uppercase transition-all hover:shadow-[0_0_26px_rgba(125,211,252,0.45)]"
                  >
                    <Eye className="h-4 w-4" />
                    <span>LIVE XAI PREVIEW</span>
                  </button>
                </Magnetic>

                <Magnetic strength={0.25}>
                  <a
                    href={primaryProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-text="CODE"
                    className="inline-flex items-center gap-2.5 rounded-full border border-ivory/20 bg-void/70 px-6 py-3 font-mono text-xs font-medium tracking-[0.16em] text-ivory uppercase transition-colors hover:border-acid hover:text-acid"
                  >
                    <Github className="h-4 w-4" />
                    <span>GITHUB REPO</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </article>

        {/* PROJECTS 02 & 03 — SECONDARY EDITORIAL CARDS (Editable in portfolioData.js) */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="project-card-reveal group flex flex-col justify-between overflow-hidden rounded-3xl border border-ivory/15 bg-charcoal/55 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-acid/45 sm:p-8"
            >
              <div>
                {/* Visual Preview */}
                <div className="mb-6">
                  <SecondaryProjectVisual theme={project.visualTheme} />
                </div>

                {/* Number & Period */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-3xl font-extrabold text-acid">
                      {project.number}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-mist uppercase">
                      {project.period}
                    </span>
                  </div>
                </div>

                <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
                  {project.category}
                </p>

                <h3 className="mt-2 font-display text-2xl font-bold text-ivory transition-colors group-hover:text-acid">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm font-light leading-relaxed text-ivory/80">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-ivory/10 bg-void/60 p-3"
                    >
                      <span className="block font-display text-sm font-bold text-ivory sm:text-base">
                        {m.value}
                      </span>
                      <span className="block font-mono text-[9px] tracking-wider text-mist uppercase">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ivory/10 bg-void/70 px-2.5 py-1 font-mono text-[10px] text-mist"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-ivory/10 pt-5">
                <Magnetic strength={0.22}>
                  <button
                    type="button"
                    onClick={() => handleDemoAction(project)}
                    data-cursor-text="DEMO"
                    className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.15em] text-void uppercase transition-colors hover:bg-acid"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>LIVE DEMO</span>
                  </button>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-text="GIT"
                    className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.15em] text-ivory uppercase transition-colors hover:border-acid hover:text-acid"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>GITHUB</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Magnetic>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Preview */}
      {selectedProject && (
        <ProjectPreviewModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

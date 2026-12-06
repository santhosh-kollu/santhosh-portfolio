import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import Magnetic from './Magnetic';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setErrorMsg('Please fill out your name, email, and message.');
      return;
    }
    setErrorMsg('');

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );

    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-ivory/10 bg-obsidian px-5 py-24 sm:px-8 md:py-36 lg:px-12"
    >
      {/* Ambient Showroom Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-acid/10 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section Index */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-ivory/10 pb-5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-acid uppercase">
            <span>06</span>
            <span className="h-[1px] w-8 bg-acid/60" />
            <span>INITIATE COLLABORATION</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.18em] text-mist uppercase">
            RESPONSE TIME · &lt; 24 HOURS
          </span>
        </div>

        {/* Monumental Headline */}
        <div className="mb-16">
          <h2 className="max-w-5xl font-display text-4xl font-extrabold leading-[0.94] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
            HAVE A PROJECT IN MIND?{' '}
            <span className="text-acid">LET&apos;S BUILD</span> SOMETHING{' '}
            <span className="font-serif text-[1.06em] font-normal italic text-ivory">
              EXTRAORDINARY.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Channels & Resume (No Phone Number) */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
            {/* Animated Hero Email Link */}
            <div className="rounded-3xl border border-ivory/15 bg-charcoal/60 p-7 sm:p-9">
              <p className="font-mono text-[11px] tracking-[0.2em] text-mist uppercase">
                DIRECT ELECTRONIC MAIL
              </p>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                data-cursor-text="EMAIL"
                className="group mt-3 inline-flex max-w-full flex-wrap items-center gap-3 break-all font-display text-xl font-bold text-ivory transition-colors hover:text-acid sm:text-2xl lg:text-3xl"
              >
                <span className="underline decoration-acid/40 decoration-2 underline-offset-8 transition-all group-hover:decoration-acid">
                  {PERSONAL_INFO.email}
                </span>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-acid transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.22}>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-acid px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.15em] text-void uppercase transition-shadow hover:shadow-[0_0_24px_rgba(125,211,252,0.45)]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>OPEN MAIL CLIENT</span>
                  </a>
                </Magnetic>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-void/70 px-5 py-2.5 font-mono text-xs tracking-[0.15em] text-ivory uppercase transition-colors hover:border-acid hover:text-acid"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-acid" />
                      <span className="text-acid">COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social & Resume Action Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* LinkedIn Direct Redirect */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="IN"
                className="group flex items-center justify-between rounded-2xl border border-ivory/15 bg-charcoal/50 p-5 transition-all duration-300 hover:border-acid hover:bg-charcoal"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-ivory/15 bg-void text-ivory transition-colors group-hover:border-acid group-hover:bg-acid group-hover:text-void">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-display text-base font-bold text-ivory">
                      LinkedIn
                    </span>
                    <span className="block font-mono text-[10px] tracking-wider text-mist uppercase">
                      Santhosh Kollu ↗
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-mist transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-acid" />
              </a>

              {/* GitHub */}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="GIT"
                className="group flex items-center justify-between rounded-2xl border border-ivory/15 bg-charcoal/50 p-5 transition-all duration-300 hover:border-acid hover:bg-charcoal"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-ivory/15 bg-void text-ivory transition-colors group-hover:border-acid group-hover:bg-acid group-hover:text-void">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-display text-base font-bold text-ivory">
                      GitHub
                    </span>
                    <span className="block font-mono text-[10px] tracking-wider text-mist uppercase">
                      Santhosh-Kollu ↗
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-mist transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-acid" />
              </a>

              {/* Resume Download — Spans full 2-column width for balance */}
              <a
                href={PERSONAL_INFO.resumePath}
                download="Kollu_Santhosh_Resume.pdf"
                data-cursor-text="PDF"
                className="group flex items-center justify-between rounded-2xl border border-acid/40 bg-acid/10 p-5 transition-all duration-300 hover:bg-acid hover:text-void sm:col-span-2"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-acid/40 bg-void text-acid transition-colors group-hover:border-void group-hover:bg-void group-hover:text-acid">
                    <Download className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-display text-base font-bold text-ivory group-hover:text-void">
                      Download Complete Resume (PDF)
                    </span>
                    <span className="block font-mono text-[10px] tracking-wider text-acid uppercase group-hover:text-void/80">
                      AI Developer · Machine Learning · Full-Stack Software Engineer
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-acid group-hover:text-void" />
              </a>
            </div>
          </div>

          {/* Right Column: Minimal Interactive Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex h-full flex-col justify-between rounded-3xl border border-ivory/15 bg-charcoal/60 p-7 sm:p-9"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-acid uppercase">
                    SEND A BRIEF
                  </span>
                  <span className="font-mono text-[10px] text-mist uppercase">
                    DIRECT TO {PERSONAL_INFO.email}
                  </span>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-mist uppercase"
                    >
                      YOUR NAME
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Ada Lovelace"
                      className="w-full rounded-xl border border-ivory/15 bg-void/80 px-4 py-3.5 font-sans text-sm text-ivory placeholder:text-mist/40 focus:border-acid focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-mist uppercase"
                    >
                      EMAIL ADDRESS
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-ivory/15 bg-void/80 px-4 py-3.5 font-sans text-sm text-ivory placeholder:text-mist/40 focus:border-acid focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-mist uppercase"
                    >
                      PROJECT OR OPPORTUNITY
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder="Tell me about the AI system, engineering role, or product idea..."
                      className="w-full resize-none rounded-xl border border-ivory/15 bg-void/80 px-4 py-3.5 font-sans text-sm text-ivory placeholder:text-mist/40 focus:border-acid focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="mt-4 font-mono text-xs text-red-400">{errorMsg}</p>
                )}

                {submitted && (
                  <p className="mt-4 rounded-xl border border-acid/40 bg-acid/10 px-4 py-3 font-mono text-xs text-acid">
                    Mail draft prepared for {PERSONAL_INFO.email}. Complete sending in your email app!
                  </p>
                )}
              </div>

              <div className="mt-8">
                <Magnetic strength={0.2} className="w-full">
                  <button
                    type="submit"
                    data-cursor-text="SEND"
                    className="flex w-full items-center justify-center gap-3 rounded-full bg-acid py-4 font-mono text-xs font-semibold tracking-[0.2em] text-void uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(125,211,252,0.45)]"
                  >
                    <span>DISPATCH MESSAGE</span>
                    <Send className="h-4 w-4" />
                  </button>
                </Magnetic>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

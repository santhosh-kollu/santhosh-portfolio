import { ArrowUp } from 'lucide-react';
import Magnetic from './Magnetic';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-ivory/10 bg-void px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-acid/40 bg-acid/10 font-display text-xs font-extrabold text-acid">
              {PERSONAL_INFO.monogram}
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-ivory">
              {PERSONAL_INFO.fullName}
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-mist uppercase">
            © {new Date().getFullYear()} · ENGINEERED WITH REACT, THREE.JS, GSAP &amp; FRAMER MOTION
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate(link.href);
              }}
              className="font-mono text-[11px] tracking-[0.16em] text-mist uppercase transition-colors hover:text-acid"
            >
              {link.label}
            </a>
          ))}

          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('#home')}
              aria-label="Back to top"
              data-cursor-text="TOP"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-charcoal text-ivory transition-colors hover:border-acid hover:bg-acid hover:text-void"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Cinematic Frame-Continuous Entry Curtain
 * Starts on mount with a live requestAnimationFrame counter & aperture sequence,
 * feeding continuous frame progress directly to the WebGL 3D Hero underneath so
 * the motion never stops or resets when the shutters open.
 */
export default function PreloaderCurtain({ onProgress, onRevealStart, onComplete }) {
  const [percent, setPercent] = useState(0);
  const [frameCount, setFrameCount] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' -> 'revealing' -> 'done'
  const rafRef = useRef(null);

  useEffect(() => {
    const startTime = performance.now();
    const duration = 1550; // Fast, cinematic, crisp

    const tick = (now) => {
      const elapsed = now - startTime;
      const raw = Math.min(elapsed / duration, 1);
      // Smooth easeOutExpo curve
      const eased = raw === 1 ? 1 : 1 - Math.pow(2, -10 * raw);
      const pct = Math.round(eased * 100);
      const frm = Math.round(eased * 108);

      setPercent(pct);
      setFrameCount(frm);
      if (onProgress) onProgress(eased);

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setPhase('revealing');
        if (onRevealStart) onRevealStart();
        setTimeout(() => {
          setPhase('done');
          if (onComplete) onComplete();
        }, 720);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [onComplete, onProgress, onRevealStart]);

  if (phase === 'done') return null;

  const isRevealing = phase === 'revealing';

  return (
    <AnimatePresence>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[110] flex flex-col justify-between overflow-hidden"
      >
        {/* Top Shutter */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isRevealing ? '-100%' : '0%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="relative h-1/2 w-full border-b border-ivory/10 bg-void/95 backdrop-blur-md"
        >
          <div className="mx-auto flex h-full max-w-7xl flex-col justify-between px-6 py-8 md:px-12">
            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-mist uppercase">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-acid animate-pulse" />
                SK // NEURAL PORTFOLIO ENGINE
              </span>
              <span>FRM {String(frameCount).padStart(3, '0')} / CONTINUOUS</span>
            </div>

            <div className="flex items-end justify-between pb-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-acid/40 bg-acid/10 font-display text-sm font-extrabold tracking-widest text-acid">
                  SK
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-acid uppercase">
                    INITIALIZING RUNTIME
                  </p>
                  <p className="font-sans text-sm text-ivory/75">
                    Kollu Mohith Naga Santhosh
                  </p>
                </div>
              </div>
              <span className="hidden font-mono text-[11px] tracking-[0.18em] text-mist/70 sm:block">
                AMARAVATI · IN
              </span>
            </div>
          </div>
        </motion.div>

        {/* Center Aperture Hairline */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isRevealing ? 0 : percent / 100, opacity: isRevealing ? 0 : 1 }}
          transition={{ duration: 0.15 }}
          className="absolute left-0 top-1/2 z-20 h-[2px] w-full origin-left -translate-y-1/2 bg-gradient-to-r from-acid/20 via-acid to-ivory"
        />

        {/* Bottom Shutter */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isRevealing ? '100%' : '0%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="relative h-1/2 w-full border-t border-ivory/10 bg-void/95 backdrop-blur-md"
        >
          <div className="mx-auto flex h-full max-w-7xl flex-col justify-between px-6 py-8 md:px-12">
            <div className="flex items-start justify-between pt-4">
              <div className="font-mono text-xs tracking-[0.2em] text-mist uppercase">
                AI SYSTEMS · COMPUTER VISION · FULL-STACK
              </div>
              <div className="font-display text-5xl font-extrabold tracking-tighter text-ivory sm:text-7xl md:text-8xl">
                {String(percent).padStart(2, '0')}
                <span className="text-acid">%</span>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.24em] text-mist/60 uppercase">
              <span>SYNCHRONIZING SHADER PIPELINE</span>
              <span>STREAMING FRAMES → LIVE HERO</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

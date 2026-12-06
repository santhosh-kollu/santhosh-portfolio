import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';

import CustomCursor from './components/CustomCursor';
import PreloaderCurtain from './components/PreloaderCurtain';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TechStackSection from './components/TechStackSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import LeadershipSection from './components/LeadershipSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'leadership', 'contact'];

export default function App() {
  const lenisRef = useRef(null);
  const entryProgressRef = useRef(0);
  const [isEntered, setIsEntered] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  const handleEntryProgress = useCallback((val) => {
    entryProgressRef.current = val;
  }, []);

  const handleRevealStart = useCallback(() => {
    entryProgressRef.current = 1;
    setIsEntered(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  // Initialize Lenis Smooth Scrolling + GSAP ScrollTrigger sync
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ({ scroll, limit }) => {
      ScrollTrigger.update();
      setScrollProgress(limit > 0 ? scroll / limit : 0);
    });

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, []);

  // Active Section Tracker
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          // Map leadership visually under experience nav pill or keep exact
          current = id === 'leadership' ? 'experience' : id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = useCallback((href) => {
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl, { offset: 0, duration: 1.25 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-void text-ivory">
        {/* Subtle Film Grain Overlay */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Magnetic Custom Cursor */}
        <CustomCursor />

        {/* Frame-Continuous Entry Curtain */}
        {!preloaderDone && (
          <PreloaderCurtain
            onProgress={handleEntryProgress}
            onRevealStart={handleRevealStart}
            onComplete={handlePreloaderComplete}
          />
        )}

        {/* Fixed Top Navigation */}
        <Navbar
          activeSection={activeSection}
          scrollProgress={scrollProgress}
          onNavigate={handleNavigate}
        />

        {/* Main Editorial Flow */}
        <main>
          <HeroSection
            isEntered={isEntered}
            entryProgressRef={entryProgressRef}
            onNavigate={handleNavigate}
          />
          <AboutSection />
          <TechStackSection />
          <ProjectsSection />
          <ExperienceTimeline />
          <LeadershipSection />
          <ContactSection />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}

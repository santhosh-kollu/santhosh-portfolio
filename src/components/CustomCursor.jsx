import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dot = { x: mouse.x, y: mouse.y };
    const ring = { x: mouse.x, y: mouse.y };
    let rafId;

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      const interactive = target.closest('a, button, [role="button"], [data-cursor]');
      if (interactive) {
        setIsHovering(true);
        const label = interactive.getAttribute('data-cursor-text') || '';
        setCursorLabel(label);
      } else {
        setIsHovering(false);
        setCursorLabel('');
      }
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const render = () => {
      dot.x += (mouse.x - dot.x) * 0.42;
      dot.y += (mouse.y - dot.y) * 0.42;
      ring.x += (mouse.x - ring.x) * 0.14;
      ring.y += (mouse.y - ring.y) * 0.14;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[120] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing Ring / Contextual Pill */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out ${
          cursorLabel
            ? 'h-16 w-16 border-acid bg-acid text-void shadow-[0_0_25px_rgba(125,211,252,0.45)]'
            : isHovering
            ? 'h-12 w-12 border-acid/80 bg-acid/10 backdrop-blur-[2px]'
            : 'h-9 w-9 border-ivory/35 bg-transparent'
        } ${isPressed ? 'scale-90' : 'scale-100'}`}
      >
        {cursorLabel && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-void uppercase">
            {cursorLabel}
          </span>
        )}
      </div>

      {/* Razor Inner Dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-acid transition-[width,height,opacity] duration-150 ${
          cursorLabel ? 'h-0 w-0 opacity-0' : isHovering ? 'h-1.5 w-1.5 opacity-100' : 'h-2 w-2 opacity-100'
        }`}
      />
    </div>
  );
}

import { useRef, useState, useEffect } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const BASE_IMAGE = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=90&auto=format&fit=crop';
const REVEAL_IMAGE = 'https://images.unsplash.com/photo-1559223607-a43c990c692c?w=1920&q=90&auto=format&fit=crop';
const SPOTLIGHT_R = 280;

function RevealLayer({ image, cursorX, cursorY }: { image: string; cursorX: number; cursorY: number }) {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reveal = revealRef.current;
    if (!reveal) return;

    if (cursorX < -900 && cursorY < -900) {
      reveal.style.maskImage = 'none';
      reveal.style.webkitMaskImage = 'none';
      return;
    }

    const mask = `radial-gradient(circle ${SPOTLIGHT_R}px at ${cursorX}px ${cursorY}px, white 0%, white 40%, rgba(255,255,255,0.75) 60%, rgba(255,255,255,0.4) 75%, rgba(255,255,255,0.12) 88%, transparent 100%)`;
    reveal.style.maskImage = mask;
    reveal.style.webkitMaskImage = mask;
  }, [cursorX, cursorY]);

  return (
    <div
      ref={revealRef}
      className="absolute inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none"
      style={{ backgroundImage: `url(${image})` }}
    />
  );
}

export function Hero() {
  const mouse = useRef({ x: -999, y: -999 });
  const smooth = useRef({ x: -999, y: -999 });
  const cursorPosRef = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number>();
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });

    const tick = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.25;
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.25;

      const dx = smooth.current.x - cursorPosRef.current.x;
      const dy = smooth.current.y - cursorPosRef.current.y;
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        cursorPosRef.current = { x: smooth.current.x, y: smooth.current.y };
        setCursorPos({ x: smooth.current.x, y: smooth.current.y });
      }

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-black" style={{ height: '100dvh' }}>
      {/* Layer 1 — Base image */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat hero-zoom z-10"
        style={{ backgroundImage: `url(${BASE_IMAGE})` }}
      />
      <div className="absolute inset-0 bg-black/40 z-20" />

      {/* Layer 2 — Spotlight reveal */}
      <RevealLayer image={REVEAL_IMAGE} cursorX={cursorPos.x} cursorY={cursorPos.y} />

      {/* Layer 3 — Hero text block */}
      <div className="absolute top-[38%] left-0 right-0 -translate-y-1/2 flex flex-col items-center text-center px-5 pointer-events-none z-50">
        <p
          className="text-xs uppercase text-white/50 mb-6 hero-anim hero-fade"
          style={{ letterSpacing: '0.15em', animationDelay: '0s' }}
        >
          Conference Management Platform
        </p>

        <h1 className="m-0 p-0">
          <span
            className="block text-white hero-anim hero-reveal"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              letterSpacing: '-0.05em',
              lineHeight: 1.1,
              animationDelay: '0.2s',
            }}
          >
            Every delegate deserves
          </span>
          <span
            className="block hero-anim hero-reveal"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: 'clamp(3.5rem, 10vw, 9rem)',
              fontWeight: 600,
              letterSpacing: '-0.06em',
              lineHeight: 0.9,
              background: 'linear-gradient(to bottom, #ffffff, rgba(255,255,255,0.7))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animationDelay: '0.38s',
            }}
          >
            FLAWLESS CHAIRING
          </span>
        </h1>
      </div>

      {/* Layer 4 — Sub-copy + CTA */}
      <div className="absolute bottom-14 left-0 right-0 flex flex-col items-center gap-6 hero-anim hero-fade z-50" style={{ animationDelay: '0.6s' }}>
        <p className="text-white/60 text-base max-w-md text-center" style={{ lineHeight: 1.7 }}>
          Multi-committee registration, country assignment, attendance scanning, and awards — all in one place.
        </p>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <Link
            to="/register"
            className="group bg-white text-black font-semibold text-base pl-6 pr-2 py-2 rounded-full flex items-center gap-3 transition-all duration-300 hover:shadow-[0_0_24px_rgba(255,255,255,0.2)] hover:scale-105 no-underline"
          >
            Start for Free
            <span className="bg-[#04316c] w-10 h-10 rounded-full flex items-center justify-center shrink-0">
              <ArrowRight className="w-4 h-4 text-white" />
            </span>
          </Link>
          <a
            href="#features"
            className="liquid-glass text-white/80 text-sm font-medium px-6 py-3 rounded-full hover:bg-white/5 transition-colors no-underline"
          >
            See How It Works
          </a>
        </div>
      </div>

      {/* Layer 5 — Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 z-50" style={{ animation: 'bounce-gentle 2s ease-in-out infinite' }}>
        <ChevronDown className="w-5 h-5 text-white/30" />
      </div>
    </section>
  );
}

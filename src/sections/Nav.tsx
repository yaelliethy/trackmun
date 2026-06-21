import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import brand from '@/config/brand';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'For Chairs', href: '#how-it-works' },
  { label: 'About Us', href: '#about' },
];

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-300 ${
        scrolled ? 'bg-black/60 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 text-white no-underline shrink-0">
          <img src={brand.logoPath} alt="TrackMUN" className="w-7 h-7" />
          <span className="font-semibold text-lg" style={{ letterSpacing: '-0.02em' }}>
            {brand.appName}
          </span>
        </Link>

        {/* Center Nav Pill — desktop */}
        <div className="hidden md:flex items-center">
          <div className="liquid-glass rounded-full px-2 py-2 flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-colors text-white/70 hover:text-white hover:bg-white/10 no-underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right CTAs — desktop */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="liquid-glass text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-white/5 transition-colors no-underline"
          >
            Log In
          </Link>
          <Link
            to="/register"
            className="bg-white text-black text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-white/90 transition-colors no-underline flex items-center gap-2"
          >
            Get Started Free
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden liquid-glass rounded-full p-2.5 text-white"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden px-4 pb-4">
          <div className="liquid-glass rounded-2xl p-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-white/80 text-sm font-medium hover:bg-white/10 transition-colors no-underline"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 mt-3 pt-3 border-t border-white/10">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 liquid-glass text-white text-sm font-medium px-5 py-2.5 rounded-full text-center no-underline"
              >
                Log In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="flex-1 bg-white text-black text-sm font-semibold px-5 py-2.5 rounded-full text-center no-underline"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

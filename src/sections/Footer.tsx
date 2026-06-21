import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin } from 'lucide-react';
import brand from '@/config/brand';

const PLATFORM_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'For Chairs', href: '#how-it-works' },
  { label: 'Register', href: '/register' },
];

const COMPANY_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Log In', href: '/login' },
];

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/[0.06] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1 — Brand */}
          <div id="about" className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 text-white mb-3">
              <img src={brand.logoPath} alt="TrackMUN" className="w-6 h-6" />
              <span className="font-semibold text-base" style={{ letterSpacing: '-0.02em' }}>
                {brand.appName}
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed m-0">
              Multi-committee conference management for Model United Nations.
            </p>
            <p className="text-white/30 text-xs leading-relaxed mt-2 max-w-[200px]">
              Built for organizers who care about getting every detail right — from registration to the final gavel.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass rounded-full p-2 text-white/40 hover:text-white/70 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass rounded-full p-2 text-white/40 hover:text-white/70 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass rounded-full p-2 text-white/40 hover:text-white/70 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 — Platform */}
          <div>
            <h4 className="text-white/60 text-xs uppercase font-semibold tracking-wider mb-4 m-0">Platform</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/40 text-sm hover:text-white/70 transition-colors no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Committees */}
          <div>
            <h4 className="text-white/60 text-xs uppercase font-semibold tracking-wider mb-4 m-0">Committees</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              {['Security Council', 'General Assembly', 'ECOSOC', 'Human Rights Council'].map((name) => (
                <li key={name}>
                  <span className="text-white/40 text-sm">{name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Company */}
          <div>
            <h4 className="text-white/60 text-xs uppercase font-semibold tracking-wider mb-4 m-0">Company</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/') ? (
                    <Link
                      to={link.href}
                      className="text-white/40 text-sm hover:text-white/70 transition-colors no-underline"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-white/40 text-sm hover:text-white/70 transition-colors no-underline"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs m-0">
            © {new Date().getFullYear()} TrackMUN. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/30 text-xs hover:text-white/50 transition-colors no-underline">
              Privacy Policy
            </a>
            <a href="#" className="text-white/30 text-xs hover:text-white/50 transition-colors no-underline">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

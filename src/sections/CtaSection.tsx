import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CtaSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden bg-black">
      {/* Decorative gradient blob */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'var(--brand-glow)' }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
        <h2
          className="text-4xl md:text-5xl text-white m-0"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontStyle: 'italic',
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
          }}
        >
          Run something worth showing up for.
        </h2>
        <p className="text-white/50 text-base max-w-md mt-4 mb-10">
          Your conference deserves more than spreadsheets. Give your delegates, chairs, and OC the platform they need.
        </p>
        <Link
          to="/register"
          className="group bg-white text-black font-semibold text-base pl-6 pr-2 py-2 rounded-full flex items-center gap-3 transition-all duration-300 hover:shadow-[0_0_24px_rgba(255,255,255,0.2)] hover:scale-105 no-underline"
        >
          Create your conference
          <span className="bg-[#04316c] w-10 h-10 rounded-full flex items-center justify-center shrink-0">
            <ArrowRight className="w-4 h-4 text-white" />
          </span>
        </Link>
        <p className="text-white/30 text-xs mt-4">Free to start. No credit card required.</p>
      </div>
    </section>
  );
}

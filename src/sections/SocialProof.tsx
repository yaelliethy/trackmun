import { Check } from 'lucide-react';

const PROOF_POINTS = [
  'Role-based access control',
  'Position paper submission',
  'Live attendance tracking',
  'One-click country assignment',
];

export function SocialProof() {
  return (
    <section className="bg-black border-t border-white/5 py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <p className="text-white/50 text-sm text-center md:text-left m-0">
          Trusted by MUN teams across leading schools
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {PROOF_POINTS.map((point, i) => (
            <div key={point} className="flex items-center gap-2">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Check className="w-4 h-4 text-[#04316c] shrink-0" />
                <span>{point}</span>
              </div>
              {i < PROOF_POINTS.length - 1 && (
                <div className="w-px h-4 bg-white/10 hidden md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

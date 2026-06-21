import { Link } from 'react-router-dom';
import { FileText, MapPin, Award, CreditCard } from 'lucide-react';

export function ForDelegates() {
  return (
    <section className="bg-black py-24 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left — text */}
        <div>
          <p
            className="text-xs uppercase mb-4"
            style={{ color: '#04316c', letterSpacing: '0.15em' }}
          >
            For Delegates & Faculty Advisors
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold text-white leading-tight m-0"
            style={{ letterSpacing: '-0.03em' }}
          >
            Know exactly where you stand
          </h2>
          <p className="text-white/50 text-base leading-relaxed mt-4 max-w-md">
            Track your registration status, committee assignment, country, attendance record, and awards — all from a single dashboard. Faculty advisors can manage their school's delegation in one place.
          </p>
          <Link
            to="/register"
            className="liquid-glass inline-flex rounded-full px-6 py-3 text-white/80 text-sm font-medium hover:bg-white/5 transition-colors no-underline mt-8"
          >
            Register your school →
          </Link>
        </div>

        {/* Right — mock UI card */}
        <div className="relative">
          <div className="liquid-glass rounded-3xl p-6">
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-[#04316c] flex items-center justify-center text-white text-sm font-semibold">
                  SC
                </div>
                <div>
                  <p className="text-white text-sm font-medium m-0">Security Council</p>
                  <p className="text-white/40 text-xs m-0">Committee Assignment</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <InfoRow icon={MapPin} label="Country" value="France" />
                <InfoRow icon={FileText} label="Paper Status" value="Submitted" />
                <InfoRow icon={CreditCard} label="Payment" value="Deposit paid" />
                <InfoRow icon={Award} label="Awards" value="—" />
              </div>
            </div>
            <p className="text-white/30 text-xs text-center mt-4 m-0">
              Delegate dashboard preview
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof FileText; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5 py-2">
      <Icon className="w-4 h-4 text-white/30 shrink-0" />
      <div>
        <p className="text-white/40 text-[11px] m-0">{label}</p>
        <p className="text-white text-sm font-medium m-0">{value}</p>
      </div>
    </div>
  );
}

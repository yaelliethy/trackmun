const STEPS = [
  {
    number: '01',
    title: 'Set up your conference',
    description:
      'Admins create councils with capacity limits, configure registration forms with custom questions, and define conference days with attendance periods.',
  },
  {
    number: '02',
    title: 'Delegates register',
    description:
      'Students complete the multi-step registration, choose committee preferences, upload payment proofs, and await approval from the admin team.',
  },
  {
    number: '03',
    title: 'Run the conference',
    description:
      'Chairs accept delegates into councils and assign countries. OC scans QR codes for attendance and benefits. Awards are given in real time.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6" style={{ background: '#030303' }}>
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p
            className="text-xs uppercase mb-4"
            style={{ color: '#04316c', letterSpacing: '0.15em' }}
          >
            For Chairs & Secretaries-General
          </p>
          <h2
            className="text-3xl md:text-5xl font-semibold text-white leading-tight m-0"
            style={{ letterSpacing: '-0.03em' }}
          >
            From zero to gavel in minutes
          </h2>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-0">
          {STEPS.map((step, i) => (
            <div key={step.number} className="flex items-start gap-6">
              {/* Step number + connector */}
              <div className="flex flex-col items-center shrink-0">
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-xs font-mono text-white/40 shrink-0">
                  {step.number}
                </div>
                {i < STEPS.length - 1 && (
                  <div className="w-px flex-1 min-h-[40px] bg-gradient-to-b from-white/15 to-white/5" />
                )}
              </div>

              {/* Content */}
              <div className="pb-12">
                <h3 className="text-white font-semibold text-lg m-0">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mt-2 m-0 max-w-lg">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

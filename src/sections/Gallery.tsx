export function Gallery() {
  return (
    <section className="py-24 px-6 overflow-hidden" style={{ background: '#030303' }}>
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p
            className="text-xs uppercase mb-4"
            style={{ color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em' }}
          >
            From the floor
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold text-white m-0"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
          >
            Conferences that ran on TrackMUN
          </h2>
          <p className="text-white/40 text-sm max-w-sm mx-auto mt-3">
            Real sessions. Real delegates. Real gavels.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-3">
          {/* HERO CELL — group + certificates photo */}
          <div className="md:col-span-8 md:row-span-2 relative rounded-2xl overflow-hidden h-[320px] md:h-[520px] group gallery-cell">
            {/* Placeholder — replace with real group certificates photo */}
            <div className="w-full h-full bg-white/[0.03] border border-white/10 flex items-center justify-center">
              <span className="text-white/20 text-sm font-mono text-center px-4">
                {'// add group_certificates_photo.jpg'}
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-white font-semibold text-lg leading-snug m-0">
                Closing Ceremony — Certificate Distribution
              </p>
              <p className="text-white/50 text-sm mt-1 m-0">
                Delegates from multiple schools, across all committees
              </p>
            </div>
            <div className="absolute top-4 right-4 liquid-glass rounded-full px-3 py-1.5 flex items-center gap-1.5">
              <span style={{ color: '#C9A84C' }} className="text-xs font-medium">
                ✦ Last Year
              </span>
            </div>
          </div>

          {/* SMALL CELL 1 — session/committee photo */}
          <div className="md:col-span-4 md:row-span-1 relative rounded-2xl overflow-hidden h-[200px] md:h-[250px] group gallery-cell">
            {/* Placeholder — replace with committee session photo */}
            <div className="w-full h-full bg-white/[0.03] border border-white/10 flex items-center justify-center">
              <span className="text-white/20 text-sm font-mono text-center px-4">
                {'// add session_photo.jpg'}
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <p className="absolute bottom-4 left-4 text-white/70 text-xs font-medium uppercase tracking-wider m-0">
              Committee in session
            </p>
          </div>

          {/* SMALL CELL 2 — dais / detail photo */}
          <div className="md:col-span-4 md:row-span-1 relative rounded-2xl overflow-hidden h-[200px] md:h-[250px] group gallery-cell">
            {/* Placeholder — replace with dais/detail photo */}
            <div className="w-full h-full bg-white/[0.03] border border-white/10 flex items-center justify-center">
              <span className="text-white/20 text-sm font-mono text-center px-4">
                {'// add dais_photo.jpg'}
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <p className="absolute bottom-4 left-4 text-white/70 text-xs font-medium uppercase tracking-wider m-0">
              On the dais
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

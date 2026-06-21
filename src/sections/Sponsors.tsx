export function Sponsors() {
  return (
    <section className="bg-black py-12 px-6 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-8">
        <p
          className="text-xs uppercase text-center mb-2"
          style={{ color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em' }}
        >
          Proudly supported by
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
          {/* Placeholder sponsor slots */}
          <div className="liquid-glass rounded-xl px-6 py-4 flex items-center justify-center opacity-50 hover:opacity-80 transition-opacity duration-300">
            {/* TODO: replace with sponsor logo */}
            <div className="w-28 h-8 bg-white/[0.06] rounded-md" />
          </div>
          <div className="liquid-glass rounded-xl px-6 py-4 flex items-center justify-center opacity-50 hover:opacity-80 transition-opacity duration-300">
            {/* TODO: replace with sponsor logo */}
            <div className="w-28 h-8 bg-white/[0.06] rounded-md" />
          </div>
          <div className="liquid-glass rounded-xl px-6 py-4 flex items-center justify-center opacity-50 hover:opacity-80 transition-opacity duration-300">
            {/* TODO: replace with sponsor logo */}
            <div className="w-28 h-8 bg-white/[0.06] rounded-md" />
          </div>
        </div>
      </div>
    </section>
  );
}

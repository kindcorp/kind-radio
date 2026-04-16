'use client';

const MILESTONES = [
  { year: '1998', label: 'KIND Radio Founded', detail: 'First broadcast from KIND Studios, Studio A' },
  { year: '2000', label: 'Studio B Opens', detail: 'Expanded with dedicated recording suite and live board' },
  { year: '2003', label: '5-Year Anniversary', detail: 'Milestone broadcast — 3 hours, full archive retrospective' },
  { year: '2006', label: 'Minimal Era Begins', detail: 'KIDKIDZ shifts into tech-house and minimal electronic' },
  { year: '2012', label: 'Final Broadcast', detail: 'The last show — emotional, powerful, 2.5 hours of history' },
  { year: '2026', label: 'KIND Returns', detail: 'Back on air twice a week — plus 20+ years of archive releases' },
];

const GENRES = [
  'House', 'Deep House', 'Techno', 'Trance', 'Progressive',
  'Acid', 'Minimal', 'Tech House', 'Breaks', 'Jungle', 'Drum & Bass', 'Electronic'
];

export default function KidkidzSection() {
  return (
    <section id="kidkidz" className="py-24 px-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #070a0f 0%, #050508 100%)' }}>

      {/* Decorative grid */}
      <div className="absolute inset-0 bg-grid-teal bg-grid opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left column — story */}
          <div className="fade-in">
            <span className="vhs-badge text-teal-400 inline-block mb-6">📻 &nbsp;The Legacy</span>

            <h2 className="font-display text-5xl md:text-6xl tracking-widest text-white mb-2 leading-tight">
              KIDKIDZ
            </h2>
            <h3 className="font-display text-2xl tracking-widest text-teal-400 mb-8">
              Live from KIND Studios
            </h3>

            <div className="space-y-5 text-slate-300 leading-relaxed">
              <p>
                From 1998 to 2012, <span className="text-white font-semibold">KIDKIDZ</span> and the KIND Radio crew built something rare — a weekly live electronic music broadcast that felt like the best underground club night you ever went to, delivered straight into your home.
              </p>
              <p>
                Fourteen years. Hundreds of live sets. A community of listeners who remember exactly where they were when they first heard it. The kind of radio that doesn&apos;t exist anymore.
              </p>
              <p>
                Every session was recorded. Most never left the studio. Cassettes, DAT tapes, reel-to-reel — a vault of music that has been sitting in silence for over two decades. <span className="text-teal-400 font-semibold">Until now.</span>
              </p>
              <p>
                KIND Radio is back on air — and we&apos;re bringing the archive with us. Two live shows a week, plus a steady stream of exclusive releases from the vault. Music that&apos;s been waiting 20+ years to be heard.
              </p>
            </div>

            {/* Genre cloud */}
            <div className="mt-8">
              <p className="font-mono text-xs text-teal-800 tracking-widest uppercase mb-4">Sounds Explored Over 23 Years</p>
              <div className="flex flex-wrap gap-2">
                {GENRES.map((g) => (
                  <span key={g}
                    className="font-mono text-xs px-3 py-1.5 border border-teal-800/40 rounded text-teal-600 hover:border-teal-500/60 hover:text-teal-400 transition-colors cursor-default">
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — timeline */}
          <div className="fade-in">
            <p className="font-mono text-xs text-teal-700 tracking-widest uppercase mb-8">The Kind Timeline</p>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500/50 via-teal-500/20 to-transparent" />

              <div className="space-y-8">
                {MILESTONES.map((m, i) => (
                  <div key={m.year} className="relative flex gap-6 pl-16" style={{ transitionDelay: `${i * 0.08}s` }}>
                    {/* Dot */}
                    <div className="absolute left-4 top-1.5 w-4 h-4 rounded-full border-2 border-teal-500 bg-void-950 flex items-center justify-center"
                      style={{ boxShadow: m.year === '2026' ? '0 0 12px rgba(20,184,166,0.8)' : 'none' }}>
                      {m.year === '2026' && (
                        <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className={`font-display text-xl tracking-widest ${m.year === '2026' ? 'text-teal-400 teal-glow' : 'text-white'}`}>
                          {m.year}
                        </span>
                        {m.year === '2026' && (
                          <span className="vhs-badge text-red-400 border-red-500/40 bg-red-500/08 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                            NOW
                          </span>
                        )}
                      </div>
                      <p className="text-white font-semibold text-sm mb-0.5">{m.label}</p>
                      <p className="text-text-dim text-xs leading-relaxed font-mono">{m.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-4">
              {[
                { value: '23', label: 'Years on Air' },
                { value: '500+', label: 'Live Sets Recorded' },
                { value: '20+', label: 'Years in the Vault' },
              ].map((stat) => (
                <div key={stat.label} className="text-center border border-teal-800/30 rounded p-4"
                  style={{ background: 'rgba(20,184,166,0.03)' }}>
                  <div className="font-display text-3xl text-teal-400 tracking-widest teal-glow">{stat.value}</div>
                  <div className="font-mono text-xs text-text-dim tracking-wide mt-1 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

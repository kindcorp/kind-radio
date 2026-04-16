'use client';

const PLATFORMS = [
  {
    name: 'Blaze on Avax',
    icon: '🔥',
    url: 'https://blaze.tv',
    color: 'from-orange-500/20 to-red-500/10',
    border: 'border-orange-500/30',
    badge: 'Live',
  },
  {
    name: 'X (Twitter)',
    icon: '✕',
    url: 'https://x.com',
    color: 'from-slate-500/20 to-slate-600/10',
    border: 'border-slate-500/30',
    badge: 'Live',
  },
  {
    name: 'Arena Social',
    icon: '🏟',
    url: 'https://arena.social',
    color: 'from-purple-500/20 to-purple-700/10',
    border: 'border-purple-500/30',
    badge: 'Live',
  },
  {
    name: 'YouTube',
    icon: '▶',
    url: 'https://youtube.com',
    color: 'from-red-600/20 to-red-700/10',
    border: 'border-red-600/30',
    badge: 'Live',
  },
];

const SCHEDULE = [
  { day: 'Wednesday', time: '9:00 PM EST', show: 'KIND Radio Live', host: 'KIDKIDZ', genre: 'Electronic / House' },
  { day: 'Saturday', time: '10:00 PM EST', show: 'KIND Radio Live', host: 'KIDKIDZ', genre: 'Dance / Underground' },
];

export default function LiveSection() {
  return (
    <section id="live" className="py-24 px-4 relative" style={{ background: '#070a0f' }}>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16 fade-in">
          <span className="vhs-badge text-red-400 border-red-500/40 bg-red-500/08 inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            On Air Now
          </span>
          <h2 className="font-display text-5xl md:text-6xl tracking-widest text-white mb-4">LIVE SHOWS</h2>
          <p className="text-text-dim font-mono text-sm tracking-wide max-w-xl mx-auto">
            KIND Radio returns twice a week — streaming live across platforms. Tune in and feel the energy of a live set direct from KIND Studios.
          </p>
        </div>

        {/* Live Player Placeholder */}
        <div className="fade-in mb-16">
          <div className="relative rounded border border-teal-500/20 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0a1a1a 0%, #050508 100%)' }}>
            {/* CRT scanlines overlay */}
            <div className="absolute inset-0 pointer-events-none z-10"
              style={{
                backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)'
              }} />

            <div className="relative z-20 flex flex-col items-center justify-center py-20 gap-6">
              <div className="flex items-end gap-1 h-10">
                {[14, 22, 30, 18, 26, 20, 28, 16, 24].map((h, i) => (
                  <div key={i} className="w-2 rounded-sm bg-teal-500"
                    style={{
                      height: `${h}px`,
                      animation: `equalizer ${1 + i * 0.1}s ease-in-out infinite`,
                      animationDelay: `${i * 0.07}s`,
                    }} />
                ))}
              </div>
              <div className="text-center">
                <p className="font-display text-3xl text-teal-400 tracking-widest mb-1">KIND RADIO LIVE</p>
                <p className="font-mono text-sm text-teal-700 tracking-wide">Stream integration coming soon — check platforms below</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 border border-red-500/40 rounded bg-red-500/10">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="font-mono text-sm text-red-400 tracking-widest uppercase">Broadcasting Live</span>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="fade-in mb-16">
          <h3 className="font-display text-3xl tracking-widest text-center text-white mb-8">
            BROADCAST <span className="text-teal-400">SCHEDULE</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {SCHEDULE.map((s, i) => (
              <div key={i} className="border border-teal-500/20 rounded p-6"
                style={{ background: 'rgba(20,184,166,0.04)' }}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-display text-2xl tracking-widest text-white">{s.day}</p>
                    <p className="font-mono text-teal-400 text-sm tracking-wide">{s.time}</p>
                  </div>
                  <span className="vhs-badge text-red-400 border-red-500/40 bg-red-500/08 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    LIVE
                  </span>
                </div>
                <p className="text-white font-semibold mb-1">{s.show}</p>
                <p className="text-text-dim text-sm font-mono">Host: {s.host}</p>
                <p className="text-teal-600 text-xs font-mono mt-1 tracking-wide uppercase">{s.genre}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Streaming platforms */}
        <div className="fade-in">
          <h3 className="font-mono text-xs tracking-[0.25em] uppercase text-teal-700 text-center mb-6">
            Watch on Your Platform
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PLATFORMS.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                className={`border ${p.border} rounded p-5 flex flex-col items-center gap-3 bg-gradient-to-br ${p.color} archive-card`}>
                <span className="text-3xl">{p.icon}</span>
                <span className="font-mono text-xs text-white tracking-wide text-center">{p.name}</span>
                <span className="vhs-badge text-red-400 border-red-500/30 bg-red-500/08 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  {p.badge}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

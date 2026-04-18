'use client';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden crt-overlay"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(20,184,166,0.06) 0%, #050508 70%)' }}>

      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-teal bg-grid opacity-100" />

      {/* Radial glow center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.08) 0%, transparent 70%)' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-24 pb-16">

        {/* Badge row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <span className="vhs-badge text-teal-400">Est. 1998</span>
          <span className="vhs-badge text-teal-400">Electronic · Dance · Underground</span>
          <span className="vhs-badge text-red-400 border-red-500/40 bg-red-500/08">● Live Twice a Week</span>
        </div>

        {/* Vinyl record SVG */}
        <div className="flex justify-center mb-10">
          <div className="relative w-52 h-52 md:w-64 md:h-64">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full"
              style={{ boxShadow: '0 0 60px rgba(20,184,166,0.25), 0 0 120px rgba(20,184,166,0.08)' }} />

            <svg viewBox="0 0 200 200" className="w-full h-full vinyl-spin" xmlns="http://www.w3.org/2000/svg">
              {/* Record body */}
              <circle cx="100" cy="100" r="98" fill="#0d0d12" />
              {/* Grooves */}
              {[92, 84, 76, 68, 60, 52, 44].map((r, i) => (
                <circle key={i} cx="100" cy="100" r={r}
                  fill="none"
                  stroke={`rgba(20,184,166,${0.12 - i * 0.012})`}
                  strokeWidth="1" />
              ))}
              {/* Label area */}
              <circle cx="100" cy="100" r="36" fill="#0f1a1a" />
              <circle cx="100" cy="100" r="36" fill="none" stroke="rgba(20,184,166,0.4)" strokeWidth="1.5" />
              {/* KIND text */}
              <text x="100" y="95" textAnchor="middle" fill="#14b8a6"
                fontFamily="monospace" fontSize="12" fontWeight="bold" letterSpacing="4">KIND</text>
              <text x="100" y="108" textAnchor="middle" fill="#fbbf24"
                fontFamily="monospace" fontSize="7" letterSpacing="2">RADIO</text>
              {/* Center hole */}
              <circle cx="100" cy="100" r="4" fill="#050508" />
              {/* Teal reflection streak */}
              <ellipse cx="75" cy="70" rx="10" ry="4" fill="rgba(20,184,166,0.06)" transform="rotate(-30,75,70)" />
            </svg>
          </div>
        </div>

        {/* Main headline */}
        <div className="mb-4">
          <h1 className="font-display text-7xl md:text-9xl tracking-widest leading-none teal-glow"
            style={{ color: '#14b8a6' }}>
            KIND
          </h1>
          <h1 className="font-display text-5xl md:text-7xl tracking-[0.3em] leading-none text-white">
            RADIO
          </h1>
        </div>

        {/* Tagline */}
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-teal-600 mb-2">
          23 Years · 1998 – Present · Two Streams
        </p>

        {/* Equalizer */}
        <div className="flex items-end justify-center gap-1 h-6 my-4">
          <span className="eq-bar" style={{ height: '12px' }} />
          <span className="eq-bar" style={{ animationDelay: '0.1s', height: '20px' }} />
          <span className="eq-bar" style={{ animationDelay: '0.25s', height: '28px' }} />
          <span className="eq-bar" style={{ animationDelay: '0.15s', height: '16px' }} />
          <span className="eq-bar" style={{ animationDelay: '0.3s', height: '24px' }} />
          <span className="eq-bar" style={{ animationDelay: '0.05s', height: '18px' }} />
          <span className="eq-bar" style={{ animationDelay: '0.2s', height: '22px' }} />
        </div>

        {/* Two-stream badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
          <span className="flex items-center gap-2 px-3 py-1.5 border border-teal-500/30 rounded text-xs font-mono text-teal-400 bg-teal-500/05">
            ⚡ KIND Radio — Electronic &amp; Dance
          </span>
          <span className="flex items-center gap-2 px-3 py-1.5 border rounded text-xs font-mono"
            style={{ color: '#f59e0b', borderColor: 'rgba(245,158,11,0.3)', background: 'rgba(245,158,11,0.05)' }}>
            🌻 Grateful Moments — Jam &amp; Dead-Centered
          </span>
        </div>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-3 leading-relaxed">
          We&apos;re back on air. Two streams — electronic music and 54 years of jam band history — plus exclusive archives from <span className="text-teal-400 font-semibold">1998–2012</span> and vault recordings dating to <span style={{ color: '#f59e0b' }} className="font-semibold">1972</span>.
        </p>
        <p className="text-sm font-mono text-teal-700 tracking-wide mb-8">
          KIDKIDZ · Live from KIND Studios · Electronic / Dance / Jam / Underground
        </p>

        {/* CTA buttons — primary row */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-3">
          <a href="#live" className="btn btn-teal text-base">
            <span>⏺</span> Tune In Live
          </a>
          <a href="#archive" className="btn btn-outline text-base">
            <span>📼</span> KIND Archive
          </a>
          <a href="#radio-player" className="btn btn-gold text-base">
            <span>📻</span> 24/7 Radio
          </a>
        </div>
        {/* Grateful Moments CTA */}
        <div className="flex justify-center">
          <a href="#grateful-moments"
            className="btn text-sm px-6 py-3 border rounded"
            style={{ color: '#f59e0b', borderColor: 'rgba(245,158,11,0.4)', background: 'rgba(245,158,11,0.06)' }}>
            <span>🌻</span> Grateful Moments — 1972 to Now
          </a>
        </div>

        {/* Scroll cue */}
        <div className="mt-16 flex justify-center">
          <a href="#live" className="flex flex-col items-center gap-2 text-teal-700 hover:text-teal-400 transition-colors">
            <span className="font-mono text-xs tracking-widest uppercase">Scroll</span>
            <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

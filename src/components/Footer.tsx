'use client';

const NAV_LINKS = [
  { label: 'Live', href: '#live' },
  { label: 'Archive', href: '#archive' },
  { label: 'Grateful Moments', href: '#grateful-moments', amber: true },
  { label: 'KIDKIDZ', href: '#kidkidz' },
  { label: 'Radio Player', href: '#radio-player' },
];

const SOCIAL = [
  { label: 'X', href: 'https://x.com', icon: '✕' },
  { label: 'Blaze', href: 'https://blaze.tv', icon: '🔥' },
  { label: 'Arena', href: 'https://arena.social', icon: '🏟' },
  { label: 'YouTube', href: 'https://youtube.com', icon: '▶' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-teal-600/15 py-12 md:py-16 px-4"
      style={{ background: '#030306' }}>
      <div className="max-w-5xl mx-auto">

        {/* Logo / Brand */}
        <div className="flex flex-col items-center mb-10">
          {/* Mini vinyl */}
          <div className="relative w-16 h-16 mb-4">
            <div className="absolute inset-0 rounded-full"
              style={{ boxShadow: '0 0 24px rgba(20,184,166,0.3)' }} />
            <svg viewBox="0 0 64 64" className="w-full h-full">
              <circle cx="32" cy="32" r="31" fill="#080810" />
              {[28, 22, 16].map((r, i) => (
                <circle key={i} cx="32" cy="32" r={r}
                  fill="none" stroke={`rgba(20,184,166,${0.2 - i * 0.04})`} strokeWidth="1" />
              ))}
              <circle cx="32" cy="32" r="11" fill="#0f1a1a" />
              <circle cx="32" cy="32" r="11" fill="none" stroke="rgba(20,184,166,0.4)" strokeWidth="1.2" />
              <text x="32" y="35" textAnchor="middle" fill="#14b8a6"
                fontFamily="monospace" fontSize="7" fontWeight="bold" letterSpacing="1">KIND</text>
              <circle cx="32" cy="32" r="2.5" fill="#050508" />
            </svg>
          </div>

          <h2 className="font-display text-4xl tracking-widest teal-glow mb-0.5"
            style={{ color: '#14b8a6' }}>
            KIND RADIO
          </h2>
          <p className="font-mono text-xs text-teal-700 tracking-[0.3em] uppercase">
            Est. 1998 · Electronic · Dance · Underground
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent to-teal-700/30" />
          <span className="text-teal-700 text-sm">◆</span>
          <div className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent to-teal-700/30" />
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-8">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}
              className={`font-mono text-xs tracking-widest uppercase transition-colors ${
                (l as {amber?: boolean}).amber
                  ? 'text-amber-700 hover:text-amber-400'
                  : 'text-text-dim hover:text-teal-400'
              }`}>
              {(l as {amber?: boolean}).amber ? '🌻 ' : ''}{l.label}
            </a>
          ))}
        </div>

        {/* Social */}
        <div className="flex justify-center gap-4 mb-10">
          {SOCIAL.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 border border-teal-800/40 rounded flex items-center justify-center text-text-dim hover:border-teal-500/60 hover:text-teal-400 transition-all"
              aria-label={s.label}>
              <span className="text-sm">{s.icon}</span>
            </a>
          ))}
        </div>

        {/* Sister site */}
        <div className="flex justify-center mb-8">
          <a href="https://worship-weekly.vercel.app" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-purple-700/30 rounded text-purple-400 text-xs font-mono tracking-widest uppercase hover:border-purple-500/50 hover:text-purple-300 transition-all">
            <span>👑</span> Sister Site: Worship Weekly
          </a>
        </div>

        {/* Copyright */}
        <p className="text-center text-xs font-mono text-teal-900 tracking-widest">
          © {year} KIND Radio · KIDKIDZ · All Rights Reserved · 23 Years of Sound
        </p>
      </div>
    </footer>
  );
}

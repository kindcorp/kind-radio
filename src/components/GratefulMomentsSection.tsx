'use client';

import { useState } from 'react';

type GratefulSet = {
  id: number;
  title: string;
  date: string;
  year: number;
  duration: string;
  genre: string;
  description: string;
  tags: string[];
  location?: string;
  format: 'Analog' | 'Digital' | 'Reel-to-Reel' | 'DAT' | 'Multi-Track';
  era: string;
};

const SETS: GratefulSet[] = [
  {
    id: 1,
    title: 'Summer Jams Vol. 1',
    date: 'August 1972',
    year: 1972,
    duration: '1:52:00',
    genre: 'Jam / Psychedelic Rock',
    description: 'One of the earliest recordings in the vault. A long-form session captured on reel-to-reel that stretches and breathes — guitar conversations that feel like they\'re speaking their own language.',
    tags: ['psychedelic', 'jam', 'guitar', 'vintage'],
    location: 'KIND Recording Studios, Studio A',
    format: 'Reel-to-Reel',
    era: 'Early 70s',
  },
  {
    id: 2,
    title: 'Dead Sessions — Winter \'78',
    date: 'January 1978',
    year: 1978,
    duration: '2:14:33',
    genre: 'Grateful Dead / Americana',
    description: 'A Dead-centered session from the heart of the late 70s. The Americana feel is undeniable — pedal steel weaving through the mix, vocals open and loose.',
    tags: ['dead', 'americana', 'pedal steel', 'winter'],
    location: 'KIND Recording Studios',
    format: 'Reel-to-Reel',
    era: 'Late 70s',
  },
  {
    id: 3,
    title: 'Grateful Nights — Live Drum Circle',
    date: 'March 1984',
    year: 1984,
    duration: '1:28:00',
    genre: 'Percussion / Tribal Jam',
    description: 'A full drum circle session — multiple percussionists, no grid, pure feel. This is the KIND drumming tradition at its most raw. Recorded midnight in the big room.',
    tags: ['drums', 'percussion', 'tribal', 'live'],
    location: 'KIND Studios — The Big Room',
    format: 'Analog',
    era: 'Mid 80s',
  },
  {
    id: 4,
    title: 'Jerry\'s Room — Acoustic Session',
    date: 'November 1989',
    year: 1989,
    duration: '58:14',
    genre: 'Acoustic / Folk',
    description: 'Stripped-back acoustic session. Just the guitar, a room, and time. Intimate in a way that the electric sessions never are. A meditation more than a performance.',
    tags: ['acoustic', 'folk', 'guitar', 'intimate'],
    location: 'KIND Studios — Studio B',
    format: 'DAT',
    era: 'Late 80s',
  },
  {
    id: 5,
    title: 'World Drum Sessions — East Meets West',
    date: 'June 1995',
    year: 1995,
    duration: '1:44:00',
    genre: 'World / Percussion Fusion',
    description: 'International percussion fusion — recordings that brought together players from three continents, documented live. One of the most globally diverse sessions in the vault.',
    tags: ['world', 'fusion', 'percussion', 'international'],
    location: 'KIND Recording Studios',
    format: 'Digital',
    era: '90s',
  },
  {
    id: 6,
    title: 'Morning Dew — Sunrise Sessions',
    date: 'May 2003',
    year: 2003,
    duration: '1:18:22',
    genre: 'Jam / Ambient',
    description: 'Recorded as the sun came up — literally. The musicians played through the night and straight into this session at dawn. There\'s a quality of light in this music.',
    tags: ['ambient', 'sunrise', 'jam', 'atmospheric'],
    location: 'KIND Studios — Live Room',
    format: 'Multi-Track',
    era: '2000s',
  },
  {
    id: 7,
    title: 'Grateful Moments: The 40-Year Session',
    date: 'September 2012',
    year: 2012,
    duration: '3:02:00',
    genre: 'All Eras Retrospective',
    description: 'A milestone gathering — musicians who\'d been playing through the KIND vaults for decades, in one room, for one session. A 40-year retrospective played live.',
    tags: ['retrospective', 'milestone', 'live', 'historic'],
    location: 'KIND Recording Studios — Full Studio',
    format: 'Multi-Track',
    era: '2010s',
  },
  {
    id: 8,
    title: 'New Vibrations — March 2026',
    date: 'March 2026',
    year: 2026,
    duration: '1:36:00',
    genre: 'Contemporary Jam / Dead-Inspired',
    description: 'The most recent Grateful Moments session — recorded live March 2026, straight from KIND Studios. The tradition continues. New players, same spirit, same open sky.',
    tags: ['contemporary', '2026', 'live', 'new'],
    location: 'KIND Recording Studios',
    format: 'Digital',
    era: 'Present',
  },
];

const ERAS = ['All', 'Early 70s', 'Late 70s', 'Mid 80s', 'Late 80s', '90s', '2000s', '2010s', 'Present'];

const FORMAT_COLORS: Record<string, string> = {
  'Reel-to-Reel': 'text-amber-400 border-amber-500/30 bg-amber-500/08',
  'Analog':       'text-orange-400 border-orange-500/30 bg-orange-500/08',
  'DAT':          'text-yellow-400 border-yellow-500/30 bg-yellow-500/08',
  'Digital':      'text-green-400 border-green-500/30 bg-green-500/08',
  'Multi-Track':  'text-lime-400 border-lime-500/30 bg-lime-500/08',
};

export default function GratefulMomentsSection() {
  const [era, setEra] = useState('All');
  const [playing, setPlaying] = useState<number | null>(null);

  const filtered = era === 'All' ? SETS : SETS.filter(s => s.era === era);

  return (
    <section
      id="grateful-moments"
      className="py-24 px-4 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #050508 0%, #0a0c07 40%, #070a05 100%)',
      }}
    >
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-600/40 to-transparent" />

      {/* Organic background texture */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 60% 40% at 20% 30%, rgba(217,119,6,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 50% 50% at 80% 70%, rgba(101,163,13,0.06) 0%, transparent 70%)
          `,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ── Header ── */}
        <div className="text-center mb-6 fade-in">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-600/40" />
            <span
              className="text-xs font-mono tracking-[0.3em] uppercase px-3 py-1 border rounded"
              style={{
                color: '#d97706',
                borderColor: 'rgba(217,119,6,0.3)',
                background: 'rgba(217,119,6,0.06)',
              }}
            >
              🌻 &nbsp;Second Stream · Live & Archive
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-600/40" />
          </div>

          <h2
            className="font-display text-5xl md:text-7xl tracking-widest leading-none mb-3"
            style={{ color: '#f59e0b', textShadow: '0 0 40px rgba(245,158,11,0.4), 0 0 80px rgba(245,158,11,0.15)' }}
          >
            GRATEFUL
          </h2>
          <h2
            className="font-display text-4xl md:text-6xl tracking-[0.4em] leading-none text-white mb-6"
          >
            MOMENTS
          </h2>

          <p
            className="text-xs font-mono tracking-[0.2em] uppercase mb-6"
            style={{ color: '#92400e' }}
          >
            Jerry Garcia & Dead-Centered Sounds · 1972 – 2026
          </p>

          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-4">
            Rooms of recordings. Reel-to-reel. Cassettes. DAT. Multi-track masters.
            Over <span className="text-amber-400 font-semibold">54 years</span> of live jam sessions,
            drum circles, and Grateful Dead-centered music — documented at{' '}
            <span className="text-amber-400 font-semibold">KIND Recording Studios</span> and from
            stages around the world.
          </p>
          <p className="text-slate-500 font-mono text-sm">
            New sessions digitized &amp; released every week directly from the studio.
          </p>
        </div>

        {/* ── Stats row ── */}
        <div className="fade-in grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {[
            { value: '54', label: 'Years Documented', sub: '1972 – 2026' },
            { value: '∞', label: 'Hours of Tape', sub: 'Rooms of recordings' },
            { value: 'Weekly', label: 'New Releases', sub: 'Digitized from vault' },
            { value: '🌐', label: 'Global Sources', sub: 'Artists worldwide' },
          ].map(stat => (
            <div
              key={stat.label}
              className="text-center border rounded p-4"
              style={{ borderColor: 'rgba(217,119,6,0.2)', background: 'rgba(217,119,6,0.04)' }}
            >
              <div
                className="font-display text-3xl mb-1"
                style={{ color: '#f59e0b', textShadow: '0 0 16px rgba(245,158,11,0.5)' }}
              >
                {stat.value}
              </div>
              <div className="text-white text-xs font-semibold">{stat.label}</div>
              <div className="text-slate-600 text-xs font-mono mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* ── Featured / Latest set ── */}
        <div className="fade-in mb-14">
          <div
            className="border rounded-sm overflow-hidden"
            style={{
              borderColor: 'rgba(245,158,11,0.3)',
              background: 'linear-gradient(135deg, #111008 0%, #0c0e07 100%)',
            }}
          >
            {/* Top accent bar */}
            <div
              className="h-1.5 w-full"
              style={{ background: 'linear-gradient(90deg, #92400e, #f59e0b, #d97706, #92400e)' }}
            />

            <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center">
              {/* Left: Featured info */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className="text-xs font-mono tracking-widest uppercase px-2 py-1 border rounded"
                    style={{ color: '#f59e0b', borderColor: 'rgba(245,158,11,0.4)', background: 'rgba(245,158,11,0.08)' }}
                  >
                    ★ Featured This Week
                  </span>
                  <span
                    className="text-xs font-mono tracking-widest uppercase px-2 py-1 border rounded flex items-center gap-1.5"
                    style={{ color: '#ef4444', borderColor: 'rgba(239,68,68,0.4)', background: 'rgba(239,68,68,0.08)' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block animate-pulse" />
                    Fresh From Studio
                  </span>
                </div>
                <h3
                  className="font-display text-3xl md:text-4xl tracking-widest text-white mb-2 leading-tight"
                >
                  {SETS[SETS.length - 1].title}
                </h3>
                <p className="font-mono text-xs mb-4" style={{ color: '#b45309' }}>
                  {SETS[SETS.length - 1].date} · {SETS[SETS.length - 1].location}
                </p>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  {SETS[SETS.length - 1].description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SETS[SETS.length - 1].tags.map(t => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2 py-0.5 border rounded"
                      style={{ color: '#78350f', borderColor: 'rgba(120,53,15,0.4)' }}
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Visual — stylized sun/record hybrid */}
              <div className="flex justify-center">
                <div className="relative w-52 h-52">
                  <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    {/* Outer glow */}
                    <circle cx="100" cy="100" r="95" fill="none" stroke="rgba(245,158,11,0.1)" strokeWidth="1" />
                    {/* Sun rays */}
                    {Array.from({ length: 12 }).map((_, i) => {
                      const angle = (i * 30 * Math.PI) / 180;
                      const x1 = 100 + 72 * Math.cos(angle);
                      const y1 = 100 + 72 * Math.sin(angle);
                      const x2 = 100 + 90 * Math.cos(angle);
                      const y2 = 100 + 90 * Math.sin(angle);
                      return (
                        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                          stroke="rgba(245,158,11,0.4)" strokeWidth="2" strokeLinecap="round" />
                      );
                    })}
                    {/* Record body */}
                    <circle cx="100" cy="100" r="68" fill="#1a1408" />
                    {/* Grooves */}
                    {[62, 55, 48, 41, 34].map((r, i) => (
                      <circle key={i} cx="100" cy="100" r={r}
                        fill="none"
                        stroke={`rgba(245,158,11,${0.15 - i * 0.02})`}
                        strokeWidth="1" />
                    ))}
                    {/* Label */}
                    <circle cx="100" cy="100" r="28" fill="#0f0c03" />
                    <circle cx="100" cy="100" r="28" fill="none" stroke="rgba(245,158,11,0.5)" strokeWidth="1.5" />
                    {/* Text */}
                    <text x="100" y="96" textAnchor="middle" fill="#f59e0b"
                      fontFamily="monospace" fontSize="7" fontWeight="bold" letterSpacing="1">GRATEFUL</text>
                    <text x="100" y="107" textAnchor="middle" fill="#d97706"
                      fontFamily="monospace" fontSize="6" letterSpacing="2">MOMENTS</text>
                    {/* Center hole */}
                    <circle cx="100" cy="100" r="3.5" fill="#050508" />
                  </svg>
                  {/* Glow ring */}
                  <div
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{ boxShadow: '0 0 60px rgba(245,158,11,0.2), 0 0 120px rgba(245,158,11,0.08)' }}
                  />
                </div>
              </div>
            </div>

            {/* Play bar */}
            <div
              className="flex items-center justify-between px-6 py-4 border-t"
              style={{ borderColor: 'rgba(245,158,11,0.15)', background: 'rgba(245,158,11,0.03)' }}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setPlaying(playing === 99 ? null : 99)}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                  style={{
                    background: playing === 99 ? '#f59e0b' : 'transparent',
                    border: '2px solid #f59e0b',
                    boxShadow: playing === 99 ? '0 0 20px rgba(245,158,11,0.5)' : 'none',
                  }}
                  aria-label={playing === 99 ? 'Pause' : 'Play'}
                >
                  <svg className="w-4 h-4" fill={playing === 99 ? '#050508' : '#f59e0b'} viewBox="0 0 24 24">
                    {playing === 99
                      ? <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                      : <path d="M8 5v14l11-7z" />}
                  </svg>
                </button>
                {playing === 99 && (
                  <div className="flex items-end gap-0.5 h-4">
                    {[8, 14, 10, 16, 12, 14, 10].map((h, i) => (
                      <div
                        key={i}
                        className="w-1.5 rounded-sm"
                        style={{
                          height: `${h}px`,
                          background: '#f59e0b',
                          animation: `equalizer ${0.8 + i * 0.1}s ease-in-out infinite`,
                          animationDelay: `${i * 0.07}s`,
                        }}
                      />
                    ))}
                  </div>
                )}
                <span className="font-mono text-xs" style={{ color: '#92400e' }}>
                  {SETS[SETS.length - 1].duration} · {SETS[SETS.length - 1].format}
                </span>
              </div>
              <a
                href="#radio-player"
                className="text-xs font-mono tracking-widest uppercase transition-colors"
                style={{ color: '#f59e0b' }}
              >
                Stream via Radio Player →
              </a>
            </div>
          </div>
        </div>

        {/* ── Era filter ── */}
        <div className="fade-in flex flex-wrap justify-center gap-2 mb-10">
          {ERAS.map(e => (
            <button
              key={e}
              onClick={() => setEra(e)}
              aria-pressed={era === e}
              className="font-mono text-xs tracking-widest uppercase px-3 py-2 border rounded transition-all"
              style={{
                borderColor: era === e ? '#f59e0b' : 'rgba(120,53,15,0.3)',
                background: era === e ? 'rgba(245,158,11,0.15)' : 'transparent',
                color: era === e ? '#fcd34d' : '#78350f',
              }}
            >
              {e}
            </button>
          ))}
        </div>

        {/* ── Session grid ── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((set, i) => (
            <div
              key={set.id}
              className="fade-in archive-card border rounded overflow-hidden"
              style={{
                borderColor: 'rgba(120,53,15,0.3)',
                background: 'linear-gradient(135deg, #110e03 0%, #0a0c07 100%)',
                transitionDelay: `${i * 0.04}s`,
              }}
            >
              {/* Top accent */}
              <div
                className="h-1 w-full"
                style={{ background: 'linear-gradient(90deg, #92400e, #f59e0b, #92400e)' }}
              />

              <div className="p-5">
                {/* Date + format badge */}
                <div className="flex items-start justify-between mb-3">
                  <span className="font-mono text-xs" style={{ color: '#78350f' }}>{set.date}</span>
                  <span
                    className={`text-xs font-mono px-2 py-0.5 border rounded ${FORMAT_COLORS[set.format]}`}
                  >
                    {set.format}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-lg tracking-wider text-white mb-1 leading-tight">
                  {set.title}
                </h3>

                {/* Genre */}
                <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: '#b45309' }}>
                  {set.genre}
                </p>

                {/* Description */}
                <p className="text-sm text-slate-500 leading-relaxed mb-3">{set.description}</p>

                {/* Location */}
                {set.location && (
                  <p className="font-mono text-xs mb-3" style={{ color: '#451a03', fontSize: '10px' }}>
                    📍 {set.location}
                  </p>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {set.tags.map(t => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2 py-0.5 border rounded"
                      style={{ color: '#451a03', borderColor: 'rgba(69,26,3,0.4)' }}
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div
                  className="flex items-center justify-between pt-3 border-t"
                  style={{ borderColor: 'rgba(120,53,15,0.2)' }}
                >
                  <span className="font-mono text-xs" style={{ color: '#78350f' }}>
                    {set.duration}
                  </span>
                  <button
                    onClick={() => setPlaying(playing === set.id ? null : set.id)}
                    aria-pressed={playing === set.id}
                    className="flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase px-3 py-1.5 border rounded transition-all"
                    style={{
                      borderColor: playing === set.id ? '#f59e0b' : 'rgba(120,53,15,0.4)',
                      background: playing === set.id ? 'rgba(245,158,11,0.15)' : 'transparent',
                      color: playing === set.id ? '#fcd34d' : '#92400e',
                    }}
                  >
                    {playing === set.id ? '⏸ Playing' : '▶ Preview'}
                  </button>
                </div>

                {/* Playing indicator */}
                {playing === set.id && (
                  <div
                    className="mt-3 flex items-center gap-2 px-3 py-2 rounded border"
                    style={{ borderColor: 'rgba(245,158,11,0.2)', background: 'rgba(245,158,11,0.04)' }}
                  >
                    <div className="flex items-end gap-0.5 h-4">
                      {[8, 14, 10, 16, 12].map((h, i2) => (
                        <div
                          key={i2}
                          className="w-1.5 rounded-sm"
                          style={{
                            height: `${h}px`,
                            background: '#f59e0b',
                            animation: `equalizer ${0.8 + i2 * 0.1}s ease-in-out infinite`,
                            animationDelay: `${i2 * 0.1}s`,
                          }}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-xs" style={{ color: '#b45309' }}>
                      Full stream at launch
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ── Weekly release note ── */}
        <div className="fade-in mt-12 text-center">
          <div
            className="inline-flex items-center gap-3 px-5 py-3 border rounded"
            style={{ borderColor: 'rgba(245,158,11,0.2)', background: 'rgba(245,158,11,0.04)' }}
          >
            <span className="text-amber-500">🎛</span>
            <span className="font-mono text-xs tracking-widest" style={{ color: '#78350f' }}>
              NEW SESSION RELEASED EVERY FRIDAY · DIGITIZED LIVE AT KIND RECORDING STUDIOS
            </span>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-600/30 to-transparent" />
    </section>
  );
}

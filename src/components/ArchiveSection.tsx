'use client';

import { useState } from 'react';

type Set = {
  id: number;
  title: string;
  date: string;
  year: number;
  duration: string;
  genre: string;
  description: string;
  tags: string[];
  exclusive?: boolean;
};

const ARCHIVE_SETS: Set[] = [
  {
    id: 1,
    title: 'KIND Debut Night Vol. 1',
    date: 'March 1998',
    year: 1998,
    duration: '2:04:18',
    genre: 'House / Electronic',
    description: 'The very first KIND Radio broadcast. Raw energy, pure underground — the set that started it all. Never released.',
    tags: ['debut', 'house', 'underground'],
    exclusive: true,
  },
  {
    id: 2,
    title: 'Summer Sessions 1999',
    date: 'July 1999',
    year: 1999,
    duration: '1:48:32',
    genre: 'Deep House / Techno',
    description: 'Late-night summer marathon set recorded live at KIND Studios. Peak warehouse energy captured on tape.',
    tags: ['deep house', 'techno', 'summer'],
    exclusive: true,
  },
  {
    id: 3,
    title: 'Y2K Countdown Special',
    date: 'December 1999',
    year: 1999,
    duration: '3:12:00',
    genre: 'Electronic / Dance',
    description: 'The legendary millennium countdown broadcast. Three hours of nonstop electronic music into the new millennium.',
    tags: ['y2k', 'millennium', 'electronic'],
    exclusive: true,
  },
  {
    id: 4,
    title: 'New Wave Trance 2001',
    date: 'April 2001',
    year: 2001,
    duration: '1:55:44',
    genre: 'Trance / Progressive',
    description: 'KIDKIDZ explores the peak trance era — melodic, hypnotic, unforgettable. Recorded direct to DAT.',
    tags: ['trance', 'progressive', 'melodic'],
    exclusive: true,
  },
  {
    id: 5,
    title: 'Acid Reflux Sessions',
    date: 'September 2003',
    year: 2003,
    duration: '2:20:10',
    genre: '303 Acid / Techno',
    description: 'A deep dive into acid techno — 303 basslines, hard kicks, dark tunnels of sound from Studio B.',
    tags: ['acid', 'techno', '303'],
    exclusive: true,
  },
  {
    id: 6,
    title: 'KIND 5-Year Anniversary Mix',
    date: 'March 2003',
    year: 2003,
    duration: '2:58:00',
    genre: 'Mixed Electronic',
    description: 'Five years of KIND Radio in one historic mix. Covers every genre the show has ever touched.',
    tags: ['anniversary', 'mixed', 'retrospective'],
    exclusive: false,
  },
  {
    id: 7,
    title: 'Studio B Late Night — Vol. 12',
    date: 'February 2006',
    year: 2006,
    duration: '1:42:00',
    genre: 'Tech House / Minimal',
    description: 'The minimal era of KIND. Stripped back, hypnotic, methodical — recorded 2AM in Studio B.',
    tags: ['minimal', 'tech house', 'late night'],
    exclusive: true,
  },
  {
    id: 8,
    title: 'Final Broadcast 2012',
    date: 'November 2012',
    year: 2012,
    duration: '2:30:00',
    genre: 'Electronic / All Eras',
    description: 'The last KIND Radio broadcast before going off air. A journey through every era — emotional, powerful, definitive.',
    tags: ['final', 'retrospective', 'historic'],
    exclusive: true,
  },
];

const YEARS = ['All', '1998', '1999', '2000s', '2006-2012'];

export default function ArchiveSection() {
  const [filter, setFilter] = useState('All');
  const [playing, setPlaying] = useState<number | null>(null);

  const filtered = ARCHIVE_SETS.filter((s) => {
    if (filter === 'All') return true;
    if (filter === '1998') return s.year === 1998;
    if (filter === '1999') return s.year === 1999;
    if (filter === '2000s') return s.year >= 2000 && s.year <= 2005;
    if (filter === '2006-2012') return s.year >= 2006;
    return true;
  });

  return (
    <section id="archive" className="py-24 px-4 relative" style={{ background: '#050508' }}>
      {/* Top gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-6 fade-in">
          <span className="vhs-badge text-gold-400 border-yellow-500/40 bg-yellow-500/08 inline-block mb-4">
            📼 &nbsp;Exclusive Archive — Never Released
          </span>
          <h2 className="font-display text-5xl md:text-6xl tracking-widest text-white mb-4">
            THE <span className="teal-glow" style={{ color: '#14b8a6' }}>VAULT</span>
          </h2>
          <p className="text-text-dim font-mono text-sm tracking-wide max-w-2xl mx-auto leading-relaxed">
            Exclusive recordings from 1998–2012. Sets that existed only on tape — never digitized, never streamed, never heard in over 20 years. Until now.
          </p>
        </div>

        {/* Warning badge */}
        <div className="fade-in flex justify-center mb-12">
          <div className="flex items-center gap-3 px-5 py-3 border border-gold-400/30 rounded bg-yellow-500/05"
            style={{ fontFamily: 'monospace' }}>
            <span className="text-gold-400 text-lg">⚠</span>
            <span className="text-xs text-yellow-400 tracking-widest uppercase">
              These recordings have not been heard publicly since original broadcast
            </span>
          </div>
        </div>

        {/* Year filter */}
        <div className="fade-in flex flex-wrap justify-center gap-3 mb-10">
          {YEARS.map((y) => (
            <button key={y} onClick={() => setFilter(y)}
              className={`font-mono text-xs tracking-widest uppercase px-4 py-2 border rounded transition-all ${
                filter === y
                  ? 'border-teal-500 bg-teal-500/20 text-teal-300'
                  : 'border-teal-800/40 text-text-dim hover:border-teal-600/60 hover:text-teal-400'
              }`}>
              {y}
            </button>
          ))}
        </div>

        {/* Archive grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((set, i) => (
            <div key={set.id}
              className={`fade-in archive-card border rounded overflow-hidden ${
                set.exclusive ? 'border-teal-500/25' : 'border-slate-700/40'
              }`}
              style={{
                background: 'linear-gradient(135deg, #0a1015 0%, #070a0f 100%)',
                transitionDelay: `${i * 0.05}s`,
              }}>

              {/* Card top bar */}
              <div className="h-1 w-full"
                style={{
                  background: set.exclusive
                    ? 'linear-gradient(90deg, #14b8a6, #fbbf24, #14b8a6)'
                    : 'linear-gradient(90deg, #374151, #6b7280)',
                }} />

              <div className="p-5">
                {/* Date + exclusive badge */}
                <div className="flex items-start justify-between mb-3">
                  <span className="font-mono text-xs text-teal-700 tracking-widest">{set.date}</span>
                  {set.exclusive && (
                    <span className="vhs-badge text-gold-400 border-yellow-500/30 bg-yellow-500/08 text-xs">
                      EXCLUSIVE
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="font-display text-xl tracking-wider text-white mb-1 leading-tight">
                  {set.title}
                </h3>

                {/* Genre */}
                <p className="font-mono text-xs text-teal-600 tracking-widest uppercase mb-3">{set.genre}</p>

                {/* Description */}
                <p className="text-sm text-text-dim leading-relaxed mb-4">{set.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {set.tags.map((t) => (
                    <span key={t} className="text-xs font-mono px-2 py-0.5 rounded border border-slate-700/50 text-slate-500">
                      #{t}
                    </span>
                  ))}
                </div>

                {/* Footer row */}
                <div className="flex items-center justify-between pt-3 border-t border-teal-900/30">
                  <span className="font-mono text-xs text-teal-700">{set.duration}</span>
                  <button
                    onClick={() => setPlaying(playing === set.id ? null : set.id)}
                    className={`flex items-center gap-2 font-mono text-xs tracking-widest uppercase px-3 py-1.5 rounded border transition-all ${
                      playing === set.id
                        ? 'border-teal-500 bg-teal-500/20 text-teal-300'
                        : 'border-teal-700/40 text-teal-600 hover:border-teal-500/60 hover:text-teal-400'
                    }`}>
                    {playing === set.id ? '⏸ Playing' : '▶ Preview'}
                  </button>
                </div>

                {/* Playing indicator */}
                {playing === set.id && (
                  <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded border border-teal-500/20 bg-teal-500/05">
                    <div className="flex items-end gap-0.5 h-4">
                      {[8, 14, 10, 16, 12].map((h, i2) => (
                        <div key={i2} className="w-1.5 rounded-sm bg-teal-500"
                          style={{
                            height: `${h}px`,
                            animation: `equalizer ${0.8 + i2 * 0.1}s ease-in-out infinite`,
                            animationDelay: `${i2 * 0.1}s`,
                          }} />
                      ))}
                    </div>
                    <span className="font-mono text-xs text-teal-400">Stream coming at full launch</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="fade-in mt-12 text-center">
          <p className="font-mono text-xs text-teal-800 tracking-widest uppercase">
            More sets being digitized and added weekly · {ARCHIVE_SETS.length} sets available now
          </p>
        </div>
      </div>

      {/* Bottom gradient divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
    </section>
  );
}

'use client';

import { useState, useRef, useEffect } from 'react';

type Station = {
  id: number;
  name: string;
  url: string;
  genre: string;
  isLive: boolean;
  stream: 'kind' | 'grateful';
  color: string;
};

const STATIONS: Station[] = [
  { id: 1, name: 'KIND Radio — Live Stream', url: '', genre: 'Electronic / Dance', isLive: true, stream: 'kind', color: '#14b8a6' },
  { id: 2, name: 'KIND Deep House Channel', url: '', genre: 'Deep House', isLive: false, stream: 'kind', color: '#14b8a6' },
  { id: 3, name: 'KIND Techno Channel', url: '', genre: 'Techno / Minimal', isLive: false, stream: 'kind', color: '#14b8a6' },
  { id: 4, name: 'KIND Archive Shuffle', url: '', genre: 'Mixed Eras 1998–2012', isLive: false, stream: 'kind', color: '#14b8a6' },
  { id: 5, name: 'Grateful Moments — Live', url: '', genre: 'Jam / Dead-Centered / Live', isLive: true, stream: 'grateful', color: '#f59e0b' },
  { id: 6, name: 'Grateful Moments — Archive', url: '', genre: 'Archive 1972–2026', isLive: false, stream: 'grateful', color: '#f59e0b' },
  { id: 7, name: 'Grateful Drum Sessions', url: '', genre: 'Percussion / Tribal', isLive: false, stream: 'grateful', color: '#f59e0b' },
];

// Fixed heights — prevents server/client hydration mismatch
const EQ_HEIGHTS = [8,20,14,28,12,24,10,22,16,26,9,21,17,25,11,27,13,23,15,19,8,24,18,22,14,26,10,20,16,28,12,18];

export default function RadioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStation, setCurrentStation] = useState(0);
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const station = STATIONS[currentStation];
  const isGrateful = station.stream === 'grateful';

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => setElapsed(t => t + 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying]);

  const fmt = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
    return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
  };

  const selectStation = (i: number) => { setCurrentStation(i); setElapsed(0); setIsPlaying(true); };

  const kindStations = STATIONS.filter(s => s.stream === 'kind');
  const gratefulStations = STATIONS.filter(s => s.stream === 'grateful');

  return (
    <section id="radio-player" className="py-24 px-4 relative" style={{ background: '#070a0f' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 fade-in">
          <span className="inline-block text-xs font-mono tracking-[0.3em] uppercase px-3 py-1 border rounded mb-4"
            style={{ color: '#14b8a6', borderColor: 'rgba(20,184,166,0.3)', background: 'rgba(20,184,166,0.06)' }}>
            📻 &nbsp;24/7 Radio
          </span>
          <h2 className="font-display text-5xl md:text-6xl tracking-widest text-white mb-2">
            KIND <span style={{ color: '#14b8a6', textShadow: '0 0 20px rgba(20,184,166,0.8)' }}>PLAYER</span>
          </h2>
          <p className="text-slate-500 font-mono text-sm tracking-wide">
            Two streams · KIND Radio + Grateful Moments · On wherever you are
          </p>
        </div>

        <div className="fade-in">
          <div className="border rounded overflow-hidden"
            style={{
              borderColor: isGrateful ? 'rgba(245,158,11,0.25)' : 'rgba(20,184,166,0.2)',
              background: 'linear-gradient(135deg, #0a1a1a 0%, #050508 100%)',
              transition: 'border-color 0.5s',
            }}>

            {/* Top accent bar */}
            <div className="h-1 w-full"
              style={{
                background: isGrateful
                  ? 'linear-gradient(90deg, #92400e, #f59e0b, #d97706)'
                  : 'linear-gradient(90deg, #0d9488, #14b8a6, #2dd4bf)',
                opacity: isPlaying ? 1 : 0.35,
                transition: 'background 0.5s, opacity 0.3s',
              }} />

            <div className="p-6 md:p-8">
              {/* Stream badge + now playing */}
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 px-3 py-1.5 border rounded text-xs font-mono font-bold tracking-widest uppercase"
                    style={{
                      borderColor: isGrateful ? 'rgba(245,158,11,0.4)' : 'rgba(20,184,166,0.4)',
                      background: isGrateful ? 'rgba(245,158,11,0.1)' : 'rgba(20,184,166,0.1)',
                      color: isGrateful ? '#f59e0b' : '#14b8a6',
                      transition: 'all 0.5s',
                    }}>
                    {isGrateful ? '🌻 Grateful' : '⚡ KIND'}
                  </div>
                  <div>
                    {station.isLive && (
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <span className="font-mono text-xs text-red-400 tracking-widest uppercase">Live</span>
                      </div>
                    )}
                    <h3 className="font-display text-xl md:text-2xl tracking-widest leading-tight"
                      style={{ color: isGrateful ? '#fcd34d' : '#e2e8f0', transition: 'color 0.5s' }}>
                      {station.name}
                    </h3>
                    <p className="font-mono text-xs tracking-widest uppercase mt-1"
                      style={{ color: isGrateful ? '#92400e' : '#0d9488', transition: 'color 0.5s' }}>
                      {station.genre}
                    </p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-mono text-2xl tabular-nums"
                    style={{ color: isGrateful ? '#f59e0b' : '#14b8a6', transition: 'color 0.5s' }}>
                    {fmt(elapsed)}
                  </div>
                  <div className="font-mono text-xs mt-0.5" style={{ color: '#374151' }}>ON AIR</div>
                </div>
              </div>

              {/* EQ Visualizer — fixed heights, no hydration mismatch */}
              <div className="mb-8 h-16 flex items-end justify-center gap-1 overflow-hidden">
                {EQ_HEIGHTS.map((h, i) => (
                  <div key={i} className="w-2 rounded-sm"
                    style={{
                      height: `${h}px`,
                      background: isGrateful
                        ? `rgba(245,158,11,${isPlaying ? 0.7 : 0.15})`
                        : `rgba(20,184,166,${isPlaying ? 0.7 : 0.15})`,
                      animation: isPlaying ? `equalizer ${0.7 + (i % 6) * 0.12}s ease-in-out infinite` : 'none',
                      animationDelay: `${(i % 7) * 0.06}s`,
                      transition: 'background 0.5s',
                    }} />
                ))}
              </div>

              {/* Transport */}
              <div className="flex items-center justify-center gap-6 mb-8">
                <button onClick={() => selectStation((currentStation - 1 + STATIONS.length) % STATIONS.length)}
                  aria-label="Previous station"
                  className="w-10 h-10 flex items-center justify-center"
                  style={{ color: isGrateful ? '#78350f' : '#0f766e' }}>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 6h2v12H6V6zm3.5 6 8.5 6V6l-8.5 6z" />
                  </svg>
                </button>

                <button onClick={() => setIsPlaying(!isPlaying)} aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    background: isPlaying ? station.color : 'transparent',
                    border: `2px solid ${station.color}`,
                    boxShadow: isPlaying ? `0 0 32px ${station.color}80` : 'none',
                  }}>
                  <svg className="w-7 h-7" fill={isPlaying ? '#050508' : station.color} viewBox="0 0 24 24">
                    {isPlaying ? <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /> : <path d="M8 5v14l11-7z" />}
                  </svg>
                </button>

                <button onClick={() => selectStation((currentStation + 1) % STATIONS.length)}
                  aria-label="Next station"
                  className="w-10 h-10 flex items-center justify-center"
                  style={{ color: isGrateful ? '#78350f' : '#0f766e' }}>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                  </svg>
                </button>

                <button onClick={() => setMuted(!muted)} aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={muted}
                  className="w-10 h-10 flex items-center justify-center transition-colors"
                  style={{ color: muted ? '#ef4444' : (isGrateful ? '#78350f' : '#0f766e') }}>
                  {muted ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Volume */}
              <div className="flex items-center gap-3 mb-8">
                <span className="font-mono text-xs w-14 text-right" style={{ color: '#374151' }}>VOL {volume}</span>
                <input type="range" min="0" max="100" value={volume}
                  onChange={e => setVolume(Number(e.target.value))}
                  className="flex-1 h-1 appearance-none rounded cursor-pointer"
                  style={{ accentColor: station.color }}
                  aria-label="Volume" />
                <span className="text-xs" aria-hidden="true">🔊</span>
              </div>

              {/* Station selector — two labeled groups */}
              <div className="border-t pt-5" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <div className="mb-5">
                  <p className="font-mono text-xs tracking-[0.2em] uppercase mb-2 flex items-center gap-2"
                    style={{ color: '#0f766e' }}>
                    <span className="w-2 h-2 rounded-full inline-block" style={{ background: '#14b8a6' }} />
                    KIND Radio
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {kindStations.map(s => {
                      const idx = STATIONS.indexOf(s);
                      const isCurrent = currentStation === idx;
                      return (
                        <button key={s.id} onClick={() => selectStation(idx)} aria-pressed={isCurrent}
                          className="text-left p-3 rounded border transition-all"
                          style={{
                            borderColor: isCurrent ? 'rgba(20,184,166,0.5)' : 'rgba(20,184,166,0.08)',
                            background: isCurrent ? 'rgba(20,184,166,0.08)' : 'transparent',
                          }}>
                          <div className="flex items-center gap-1.5 mb-0.5">
                            {s.isLive && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
                            <span className="font-mono text-xs font-bold truncate"
                              style={{ color: isCurrent ? '#2dd4bf' : '#4b5563' }}>{s.name}</span>
                          </div>
                          <p className="font-mono text-xs truncate" style={{ color: '#1f2937' }}>{s.genre}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-xs tracking-[0.2em] uppercase mb-2 flex items-center gap-2"
                    style={{ color: '#92400e' }}>
                    <span className="w-2 h-2 rounded-full inline-block" style={{ background: '#f59e0b' }} />
                    Grateful Moments
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {gratefulStations.map(s => {
                      const idx = STATIONS.indexOf(s);
                      const isCurrent = currentStation === idx;
                      return (
                        <button key={s.id} onClick={() => selectStation(idx)} aria-pressed={isCurrent}
                          className="text-left p-3 rounded border transition-all"
                          style={{
                            borderColor: isCurrent ? 'rgba(245,158,11,0.5)' : 'rgba(120,53,15,0.15)',
                            background: isCurrent ? 'rgba(245,158,11,0.08)' : 'transparent',
                          }}>
                          <div className="flex items-center gap-1.5 mb-0.5">
                            {s.isLive && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
                            <span className="font-mono text-xs font-bold truncate"
                              style={{ color: isCurrent ? '#fcd34d' : '#4b5563' }}>{s.name}</span>
                          </div>
                          <p className="font-mono text-xs truncate" style={{ color: '#1f2937' }}>{s.genre}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Volume progress bar */}
            <div className="h-1 w-full transition-all duration-300"
              style={{ background: `linear-gradient(90deg, ${station.color} ${muted ? 0 : volume}%, rgba(255,255,255,0.04) ${muted ? 0 : volume}%)` }} />
          </div>

          <p className="text-center font-mono text-xs mt-4" style={{ color: '#1f2937' }}>
            ⚡ Stream URLs connected at launch · KIND Radio + Grateful Moments
          </p>
        </div>
      </div>
    </section>
  );
}

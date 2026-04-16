'use client';

import { useState, useRef, useEffect } from 'react';

const STATIONS = [
  { name: 'KIND Radio — Live Stream', url: '', genre: 'Electronic / Dance', isLive: true },
  { name: 'KIND Deep House Channel', url: '', genre: 'Deep House', isLive: false },
  { name: 'KIND Techno Channel', url: '', genre: 'Techno / Minimal', isLive: false },
  { name: 'KIND Archive Shuffle', url: '', genre: 'Mixed Eras 1998–2012', isLive: false },
];

export default function RadioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStation, setCurrentStation] = useState(0);
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const station = STATIONS[currentStation];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) setCurrentTime((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const fmt = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}:${m.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
    return `${m.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
  };

  const togglePlay = () => setIsPlaying(!isPlaying);
  const selectStation = (i: number) => {
    setCurrentStation(i);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  return (
    <section id="radio-player" className="py-24 px-4 relative"
      style={{ background: '#070a0f' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 fade-in">
          <span className="vhs-badge text-teal-400 inline-block mb-4">📻 &nbsp;24/7 Radio</span>
          <h2 className="font-display text-5xl md:text-6xl tracking-widest text-white mb-4">
            KIND <span className="teal-glow" style={{ color: '#14b8a6' }}>PLAYER</span>
          </h2>
          <p className="text-text-dim font-mono text-sm tracking-wide">
            Tune into KIND Radio anytime — live streams and archive channels, 24 hours a day.
          </p>
        </div>

        {/* Main Player */}
        <div className="fade-in">
          <div className="border border-teal-500/20 rounded overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0a1a1a 0%, #050508 100%)' }}>

            {/* CRT top bar */}
            <div className="h-1 w-full bg-gradient-to-r from-teal-600 via-teal-400 to-teal-600"
              style={{ opacity: isPlaying ? 1 : 0.3, transition: 'opacity 0.3s' }} />

            <div className="p-6 md:p-8">
              {/* Station info row */}
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-4">
                  {/* Vinyl mini */}
                  <div className={`relative w-16 h-16 flex-shrink-0 ${isPlaying ? 'vinyl-spin' : ''}`}>
                    <svg viewBox="0 0 64 64" className="w-full h-full">
                      <circle cx="32" cy="32" r="31" fill="#0d0d12" />
                      <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(20,184,166,0.2)" strokeWidth="1" />
                      <circle cx="32" cy="32" r="20" fill="none" stroke="rgba(20,184,166,0.15)" strokeWidth="0.8" />
                      <circle cx="32" cy="32" r="14" fill="none" stroke="rgba(20,184,166,0.1)" strokeWidth="0.7" />
                      <circle cx="32" cy="32" r="10" fill="#0f1a1a" />
                      <circle cx="32" cy="32" r="10" fill="none" stroke="rgba(20,184,166,0.4)" strokeWidth="1" />
                      <circle cx="32" cy="32" r="3" fill="#14b8a6" />
                    </svg>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {station.isLive && (
                        <span className="flex items-center gap-1 vhs-badge text-red-400 border-red-500/30 bg-red-500/08">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                          LIVE
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl md:text-2xl tracking-widest text-white leading-tight">
                      {station.name}
                    </h3>
                    <p className="font-mono text-xs text-teal-600 tracking-widest uppercase mt-1">
                      {station.genre}
                    </p>
                  </div>
                </div>

                {/* Time */}
                <div className="text-right">
                  <div className="font-mono text-2xl text-teal-400 tabular-nums">{fmt(currentTime)}</div>
                  <div className="font-mono text-xs text-teal-800 mt-1">ON AIR</div>
                </div>
              </div>

              {/* Equalizer visualization */}
              <div className="mb-8">
                <div className="h-16 flex items-end justify-center gap-1">
                  {Array.from({ length: 32 }).map((_, i) => {
                    const baseH = 8 + Math.sin(i * 0.8) * 10 + Math.random() * 4;
                    return (
                      <div key={i} className="w-2 rounded-sm"
                        style={{
                          height: `${baseH}px`,
                          background: `rgba(20,184,166,${isPlaying ? 0.6 + Math.random() * 0.4 : 0.15})`,
                          animation: isPlaying ? `equalizer ${0.8 + (i % 5) * 0.1}s ease-in-out infinite` : 'none',
                          animationDelay: `${(i % 7) * 0.07}s`,
                        }} />
                    );
                  })}
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-6 mb-8">
                {/* Prev */}
                <button
                  onClick={() => selectStation((currentStation - 1 + STATIONS.length) % STATIONS.length)}
                  className="w-10 h-10 flex items-center justify-center text-teal-600 hover:text-teal-400 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 6h2v12H6V6zm3.5 6l8.5 6V6l-8.5 6z"/>
                  </svg>
                </button>

                {/* Play / Pause */}
                <button
                  onClick={togglePlay}
                  className="w-16 h-16 rounded-full flex items-center justify-center transition-all"
                  style={{
                    background: isPlaying ? '#14b8a6' : 'transparent',
                    border: '2px solid #14b8a6',
                    boxShadow: isPlaying ? '0 0 32px rgba(20,184,166,0.5)' : 'none',
                  }}>
                  {isPlaying ? (
                    <svg className="w-7 h-7" fill={isPlaying ? '#050508' : '#14b8a6'} viewBox="0 0 24 24">
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                    </svg>
                  ) : (
                    <svg className="w-7 h-7" fill="#14b8a6" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </button>

                {/* Next */}
                <button
                  onClick={() => selectStation((currentStation + 1) % STATIONS.length)}
                  className="w-10 h-10 flex items-center justify-center text-teal-600 hover:text-teal-400 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
                  </svg>
                </button>

                {/* Mute */}
                <button onClick={() => setMuted(!muted)}
                  className={`w-10 h-10 flex items-center justify-center transition-colors ${
                    muted ? 'text-red-400' : 'text-teal-600 hover:text-teal-400'
                  }`}>
                  {muted ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M12 6v12m-3.536-9.536A5 5 0 005.93 12a5 5 0 002.534 4.464M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Volume */}
              <div className="flex items-center gap-3 mb-6">
                <span className="font-mono text-xs text-teal-800 w-14 text-right">VOL {volume}</span>
                <input type="range" min="0" max="100" value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="flex-1 h-1 appearance-none rounded cursor-pointer"
                  style={{ accentColor: '#14b8a6' }} />
                <span className="font-mono text-xs text-teal-800 w-4">🔊</span>
              </div>

              {/* Station selector */}
              <div className="border-t border-teal-900/30 pt-5">
                <p className="font-mono text-xs text-teal-800 tracking-widest uppercase mb-3">Channels</p>
                <div className="grid grid-cols-2 gap-2">
                  {STATIONS.map((s, i) => (
                    <button key={i} onClick={() => selectStation(i)}
                      className={`text-left p-3 rounded border transition-all ${
                        currentStation === i
                          ? 'border-teal-500/50 bg-teal-500/10'
                          : 'border-teal-900/30 hover:border-teal-700/50 bg-transparent'
                      }`}>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        {s.isLive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                        )}
                        <span className={`font-mono text-xs font-bold tracking-wide ${
                          currentStation === i ? 'text-teal-300' : 'text-slate-400'
                        }`}>{s.name}</span>
                      </div>
                      <p className="font-mono text-xs text-teal-800">{s.genre}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="h-1 w-full"
              style={{
                background: `linear-gradient(90deg, #14b8a6 ${volume}%, rgba(20,184,166,0.1) ${volume}%)`,
                transition: 'background 0.2s'
              }} />
          </div>

          {/* Coming soon note */}
          <p className="text-center font-mono text-xs text-teal-900 mt-4 tracking-widest">
            ⚡ Live stream URLs will be connected at launch · Player UI is fully functional
          </p>
        </div>
      </div>
    </section>
  );
}

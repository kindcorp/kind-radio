'use client';

import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Live', href: '#live' },
  { label: 'Archive', href: '#archive' },
  { label: 'KIDKIDZ', href: '#kidkidz' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Radio', href: '#radio-player' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-teal-600/20"
      style={{ background: 'rgba(5,5,8,0.92)', backdropFilter: 'blur(16px)' }}>
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="relative w-9 h-9">
            <div className="absolute inset-0 rounded-full border border-teal-500/60 flex items-center justify-center"
              style={{ boxShadow: '0 0 12px rgba(20,184,166,0.5)' }}>
              <svg viewBox="0 0 40 40" className="w-7 h-7">
                <circle cx="20" cy="20" r="18" fill="#0a0f14" />
                <circle cx="20" cy="20" r="14" fill="none" stroke="rgba(20,184,166,0.3)" strokeWidth="1" />
                <circle cx="20" cy="20" r="10" fill="none" stroke="rgba(20,184,166,0.2)" strokeWidth="0.8" />
                <circle cx="20" cy="20" r="6" fill="#14b8a6" opacity="0.15" />
                <circle cx="20" cy="20" r="2.5" fill="#14b8a6" />
              </svg>
            </div>
          </div>
          <div>
            <span className="font-display text-xl tracking-widest text-teal-400 leading-none">KIND</span>
            <span className="block text-xs font-mono text-teal-600/80 tracking-widest uppercase leading-none">Radio</span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href}
              className="text-sm font-mono tracking-widest uppercase text-text-dim hover:text-teal-400 transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        {/* Live badge + hamburger */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded border border-red-500/40 bg-red-500/10">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-mono text-red-400 tracking-widest uppercase">On Air</span>
          </div>

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-teal-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-teal-600/20 px-4 py-4 flex flex-col gap-4"
          style={{ background: 'rgba(5,5,8,0.98)' }}>
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-sm font-mono tracking-widest uppercase text-text-dim hover:text-teal-400 transition-colors">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

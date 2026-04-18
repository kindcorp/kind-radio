'use client';

import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Live', href: '#live' },
  { label: 'Archive', href: '#archive' },
  { label: 'Grateful Moments', href: '#grateful-moments' },
  { label: 'KIDKIDZ', href: '#kidkidz' },
  { label: 'Radio', href: '#radio-player' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  // Scroll-spy: track which section is in view
  useEffect(() => {
    const sectionIds = NAV_LINKS.map(l => l.href.replace('#', ''));

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the topmost intersecting section
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Track navbar shadow on scroll
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-teal-600/20 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(5,5,8,0.97)' : 'rgba(5,5,8,0.85)',
        backdropFilter: 'blur(20px)',
        boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo — clicking scrolls to top */}
        <a
          href="#"
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-3 group"
          aria-label="KIND Radio — back to top"
        >
          <div className="relative w-9 h-9">
            <div
              className="absolute inset-0 rounded-full border border-teal-500/60 flex items-center justify-center transition-all group-hover:border-teal-400"
              style={{ boxShadow: '0 0 12px rgba(20,184,166,0.5)' }}
            >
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
            <span className="font-display text-xl tracking-widest text-teal-400 leading-none group-hover:text-teal-300 transition-colors">KIND</span>
            <span className="block text-xs font-mono text-teal-600/80 tracking-widest uppercase leading-none">Radio</span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map(l => {
            const sectionId = l.href.replace('#', '');
            const isActive = active === sectionId;
            const isGrateful = l.label === 'Grateful Moments';
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative text-xs font-mono tracking-widest uppercase transition-colors pb-0.5 ${
                  isGrateful
                    ? isActive
                      ? 'text-amber-400'
                      : 'text-amber-600/70 hover:text-amber-400'
                    : isActive
                      ? 'text-teal-400'
                      : 'text-slate-500 hover:text-teal-400'
                }`}
              >
                {l.label}
                {/* Active underline indicator */}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-px transition-all duration-300 ${
                    isActive
                      ? isGrateful ? 'bg-amber-400 opacity-100' : 'bg-teal-400 opacity-100'
                      : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Right side: Live badge + hamburger */}
        <div className="flex items-center gap-3">
          {/* Live badge */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded border border-red-500/40 bg-red-500/10">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" aria-hidden="true" />
            <span className="text-xs font-mono text-red-400 tracking-widest uppercase">On Air</span>
          </div>

          {/* Mobile: hamburger — has visible focus ring for a11y */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-teal-400 hover:text-teal-300 p-1 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu — slide down with smooth transition */}
      <div
        className={`md:hidden border-t border-teal-600/20 overflow-hidden transition-all duration-300 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(5,5,8,0.99)' }}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {/* Live badge mobile */}
          <div className="flex items-center gap-2 mb-3 pb-3 border-b border-teal-900/40">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-mono text-red-400 tracking-widest uppercase">On Air Now</span>
          </div>
          {NAV_LINKS.map(l => {
            const isGrateful = l.label === 'Grateful Moments';
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`py-2.5 px-2 text-sm font-mono tracking-widest uppercase rounded transition-all ${
                  isGrateful
                    ? 'text-amber-500/80 hover:text-amber-400 hover:bg-amber-500/05'
                    : 'text-slate-400 hover:text-teal-400 hover:bg-teal-500/05'
                }`}
              >
                {isGrateful ? '🌻 ' : ''}{l.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

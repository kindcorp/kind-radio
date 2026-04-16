import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'KIND Radio — 23 Years of Electronic & Dance Music',
  description: 'KIND Radio returns. Live from KIND Studios — twice a week. Plus exclusive archive sets from 1998–2012 never heard in 20+ years. Electronic, dance, and underground sounds.',
  keywords: ['KIND Radio', 'KIDKIDZ', 'electronic music', 'dance music', 'live radio', 'archive sets', 'underground music'],
  openGraph: {
    title: 'KIND Radio — Back On Air',
    description: 'Exclusive archive recordings from 1998–2012. Live twice a week from KIND Studios.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{__html: `
          (function() {
            var io = new IntersectionObserver(function(entries) {
              entries.forEach(function(e) {
                if (e.isIntersecting) {
                  e.target.classList.add('visible');
                }
              });
            }, { threshold: 0.08 });
            function observe() {
              document.querySelectorAll('.fade-in').forEach(function(el) { io.observe(el); });
            }
            if (document.readyState === 'loading') {
              document.addEventListener('DOMContentLoaded', observe);
            } else {
              observe();
            }
          })();
        `}} />
      </body>
    </html>
  );
}

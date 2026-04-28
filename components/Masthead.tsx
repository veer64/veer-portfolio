'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Masthead() {
  const [activeHash, setActiveHash] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Track current URL hash so we can highlight the active nav link
  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash || '#cover');
    updateHash();
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, []);

  const navLinks = [
    { label: '00 Cover', hash: '#cover' },
    { label: '01 Roots', hash: '#roots' },
    { label: '02 Hustle', hash: '#hustle' },
    { label: '03 The Move', hash: '#the-move' },
    { label: '04 The Next', hash: '#the-next' },
  ];

  return (
    <header className="fixed top-0 w-full bg-beige border-b-[1.5px] border-ink z-50">
      <div className="flex justify-between items-center px-8 py-[0.6rem]">

        {/* LEFT: Pulsing dot + title */}
        <div className="flex items-center gap-[1.5rem]">
          <div
            className="w-[7px] h-[7px] rounded-full bg-red flex-shrink-0"
            style={{ animation: 'pulse-dot 2s ease-in-out infinite' }}
          />
          <span className="font-mono text-xs uppercase tracking-widest text-ink whitespace-nowrap hidden sm:inline">
            Vol. 01 · The Comeback Kid
          </span>
        </div>

        {/* RIGHT: Desktop nav */}
        <nav className="hidden md:flex items-center gap-[1.2rem]">
          {navLinks.map((link) => {
            const isActive = activeHash === link.hash;
            return (
              <Link
                key={link.hash}
                href={`/${link.hash}`}
                scroll={false}
                className={`font-mono text-xs uppercase tracking-widest transition-colors relative pb-1 ${
                  isActive ? 'text-red' : 'text-ink hover:text-soft-ink'
                }`}
              >
                {link.label}
                {isActive && (
                  <div className="absolute bottom-[-4px] left-0 w-full h-0.5 bg-red" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Hamburger (mobile only) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col gap-1 w-6 h-6 justify-center items-center"
          aria-label="Toggle menu"
        >
          <div className="w-5 h-0.5 bg-ink" />
          <div className="w-5 h-0.5 bg-ink" />
          <div className="w-5 h-0.5 bg-ink" />
        </button>
      </div>

      {/* Mobile nav */}
      {mobileMenuOpen && (
        <nav className="md:hidden px-8 pb-4 flex flex-col gap-3 bg-beige">
          {navLinks.map((link) => {
            const isActive = activeHash === link.hash;
            return (
              <Link
                key={link.hash}
                href={`/${link.hash}`}
                scroll={false}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-mono text-xs uppercase tracking-widest ${
                  isActive ? 'text-red' : 'text-ink'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
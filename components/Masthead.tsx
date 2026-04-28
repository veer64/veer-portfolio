'use client';

import Link from 'next/link';
import { useState } from 'react';

interface MastheadProps {
  activePage: string;
}

export default function Masthead({ activePage }: MastheadProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: '00 Cover', href: '/' },
    { label: '01 Roots', href: '/roots' },
    { label: '02 Hustle', href: '/hustle' },
    { label: '03 The Move', href: '/the-move' },
    { label: '04 The Next', href: '/the-next' },
  ];

  return (
    <header className="fixed top-0 w-full bg-beige border-b-[1.5px] border-ink z-50">
      {/* Main masthead flex container: space between left and right */}
      <div className="flex justify-between items-center px-8 py-[0.6rem]">
        
        {/* LEFT SIDE: Pulsing dot + title */}
        <div className="flex items-center gap-[1.5rem]">
          {/* Red pulsing dot - 7px diameter */}
          <div
            className="w-[7px] h-[7px] rounded-full bg-red flex-shrink-0"
            style={{
              animation: 'pulse-dot 2s ease-in-out infinite',
            }}
          />
          
          {/* Title text - hide on very small screens */}
          <span className="font-mono text-xs uppercase tracking-widest text-ink whitespace-nowrap hidden sm:inline">
            Vol. 01 · The Comeback Kid
          </span>
        </div>

        {/* RIGHT SIDE: Navigation (desktop) + hamburger (mobile) */}
        <nav className="hidden md:flex items-center gap-[1.2rem]">
          {navLinks.map((link) => {
            const isActive = activePage === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-mono text-xs uppercase tracking-widest transition-colors relative pb-1 ${
                  isActive ? 'text-red' : 'text-ink hover:text-soft-ink'
                }`}
              >
                {link.label}
                {/* Red underline for active link */}
                {isActive && (
                  <div className="absolute bottom-[-4px] left-0 w-full h-0.5 bg-red" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Hamburger menu button (mobile only) */}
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

      {/* Mobile navigation menu (slides down when open) */}
      {mobileMenuOpen && (
        <nav className="md:hidden px-8 pb-4 flex flex-col gap-3 bg-beige">
          {navLinks.map((link) => {
            const isActive = activePage === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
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

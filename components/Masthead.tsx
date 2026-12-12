'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { scrollToSection } from '@/lib/scrollToSection';

export default function Masthead() {
  const [activeHash, setActiveHash] = useState<string>('#cover');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredHash, setHoveredHash] = useState<string | null>(null);

  const navLinks = [
    {
      label: '00 Cover',
      hash: '#cover',
      subtitle: 'Half data scientist. Half AI engineer.',
    },
    {
      label: '01 Roots',
      hash: '#roots',
      subtitle: "Where I'm from",
    },
    {
      label: '★ Copilot',
      hash: '#cover-story',
      subtitle: 'The flagship: an AI agent for FPL',
    },
    {
      label: '02 Hustle',
      hash: '#hustle',
      subtitle: 'Three internships',
    },
    {
      label: '03 The Move',
      hash: '#the-move',
      subtitle: 'ASU 2024',
    },
    {
      label: '04 The Next',
      hash: '#the-next',
      subtitle: 'NYC 2026',
    },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    e.preventDefault();

    scrollToSection(hash);

    setActiveHash(hash);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const header = document.querySelector('header') as HTMLElement | null;

      const headerHeight =
        header?.getBoundingClientRect().height || 0;

      let currentHash = '#cover';

      navLinks.forEach((link) => {
        const section = document.querySelector(
          link.hash
        ) as HTMLElement | null;

        if (!section) return;

        const rect = section.getBoundingClientRect();

        const sectionTop =
          window.scrollY +
          rect.top -
          headerHeight -
          80;

        if (window.scrollY >= sectionTop) {
          currentHash = link.hash;
        }
      });

      setActiveHash(currentHash);
    };

    updateActiveSection();

    window.addEventListener(
      'scroll',
      updateActiveSection,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      updateActiveSection
    );

    return () => {
      window.removeEventListener(
        'scroll',
        updateActiveSection
      );

      window.removeEventListener(
        'resize',
        updateActiveSection
      );
    };
  }, []);

  return (
    <motion.header
      className="fixed top-0 w-full bg-beige border-b-[1.5px] border-ink z-50"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.7,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <div className="flex justify-between items-center px-8 pt-[0.35rem] pb-[0.35rem]">
        <motion.div
          className="flex items-center gap-[1.5rem]"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.4,
            ease: [0.4, 0, 0.2, 1],
          }}
        >
          <div
            className="w-[7px] h-[7px] rounded-full bg-red flex-shrink-0"
            style={{
              animation:
                'pulse-dot 2s ease-in-out infinite',
            }}
          />

          <span className="font-mono text-[10px] uppercase tracking-widest text-ink whitespace-nowrap hidden sm:inline">
            Vol. 01 · The Comeback Kid
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-[1.2rem]">
          {navLinks.map((link, i) => {
            const isActive =
              activeHash === link.hash;

            const isHovered =
              hoveredHash === link.hash;

            return (
              <motion.div
                key={link.hash}
                className="relative"
                onMouseEnter={() =>
                  setHoveredHash(link.hash)
                }
                onMouseLeave={() =>
                  setHoveredHash(null)
                }
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.6 + i * 0.08,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                <a
                  href={link.hash}
                  onClick={(e) =>
                    handleNavClick(e, link.hash)
                  }
                  className={`font-mono text-[10px] uppercase tracking-widest transition-colors relative pb-1 group cursor-pointer ${
                    isActive
                      ? 'text-red'
                      : 'text-ink hover:text-red'
                  }`}
                >
                  {link.label}

                  {isActive && (
                    <motion.div
                      className="absolute bottom-[-1px] left-0 h-0.5 bg-red"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{
                        duration: 0.4,
                        ease: [0.4, 0, 0.2, 1],
                      }}
                    />
                  )}

                  {!isActive && (
                    <span className="absolute bottom-[-4px] left-0 h-[1.5px] bg-red w-0 group-hover:w-full transition-all duration-300 ease-out" />
                  )}
                </a>

                {isHovered && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -4,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.18,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    className="absolute top-full mt-3 left-1/2 -translate-x-1/2 bg-ink text-cream px-4 py-2 shadow-[4px_4px_0_#C8102E] border-[1.5px] border-ink whitespace-nowrap z-50 pointer-events-none"
                  >
                    <span
                      className="font-display italic text-sm leading-tight"
                      style={{
                        fontVariationSettings:
                          '"opsz" 72, "SOFT" 0',
                      }}
                    >
                      {link.subtitle}
                    </span>

                    <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[7px] border-b-ink" />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() =>
            setMobileMenuOpen((prev) => !prev)
          }
          className="md:hidden flex flex-col gap-1 w-6 h-6 justify-center items-center"
          aria-label="Toggle menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.4,
            delay: 0.5,
          }}
        >
          <div className="w-5 h-0.5 bg-ink" />
          <div className="w-5 h-0.5 bg-ink" />
          <div className="w-5 h-0.5 bg-ink" />
        </motion.button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.nav
          className="md:hidden px-8 pb-4 flex flex-col gap-3 bg-beige overflow-hidden"
          initial={{
            height: 0,
            opacity: 0,
          }}
          animate={{
            height: 'auto',
            opacity: 1,
          }}
          exit={{
            height: 0,
            opacity: 0,
          }}
          transition={{ duration: 0.3 }}
        >
          {navLinks.map((link) => {
            const isActive =
              activeHash === link.hash;

            return (
              <a
                key={link.hash}
                href={link.hash}
                onClick={(e) =>
                  handleNavClick(e, link.hash)
                }
                className={`font-mono text-xs uppercase tracking-widest cursor-pointer ${
                  isActive
                    ? 'text-red'
                    : 'text-ink'
                }`}
              >
                <div>{link.label}</div>

                <div className="font-display italic text-[11px] text-soft-ink mt-0.5 normal-case tracking-normal">
                  {link.subtitle}
                </div>
              </a>
            );
          })}
        </motion.nav>
      )}
    </motion.header>
  );
}
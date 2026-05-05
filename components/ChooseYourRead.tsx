'use client';

import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';

interface LaneCardProps {
  delay: number;
  isVisible: boolean;
  laneNumber: string;
  label: string;
  time: string;
  hero: string;
  body: string;
  tags: string[];
  ctaText: string;
  ctaHref: string;
  accent: 'top' | 'bottom';
}

function LaneCard({
  delay,
  isVisible,
  laneNumber,
  label,
  time,
  hero,
  body,
  tags,
  ctaText,
  ctaHref,
  accent,
}: LaneCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] }}
      className={`relative ${accent === 'bottom' ? 'lg:mt-12' : ''}`}
    >
      {/* Decorative oversized lane number behind card */}
      <div
        className="absolute -top-6 -left-2 md:-left-4 pointer-events-none select-none font-display italic font-black text-red leading-none z-0"
        style={{
          fontSize: 'clamp(5rem, 10vw, 8rem)',
          opacity: 0.15,
          fontVariationSettings: '"opsz" 144, "SOFT" 0',
        }}
      >
        {laneNumber}
      </div>

      <Link
        href={ctaHref}
        scroll={false}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`block no-underline relative border-[3px] border-ink p-8 lg:p-10 transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isHovered ? 'bg-ink -translate-x-[2px] -translate-y-[2px]' : 'bg-cream'
        }`}
        style={{
          boxShadow: isHovered ? '14px 14px 0 0 var(--color-red)' : '12px 12px 0 0 var(--color-red)',
          zIndex: 1,
        }}
      >
        {/* Label + Reading time */}
        <div className="flex items-start justify-between mb-8 relative z-10">
          <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-red font-medium">
            LANE {laneNumber} ·{' '}
            <span className={isHovered ? 'text-cream' : 'text-ink'}>
              {label}
            </span>
          </div>
          <div
            className={`font-mono text-[11px] tracking-[0.12em] uppercase font-medium px-3 py-1 transition-all duration-[400ms] ${
              isHovered ? 'bg-red text-cream' : 'bg-transparent text-ink'
            }`}
          >
            {time}
          </div>
        </div>

        {/* Hero text */}
        <h3
          className={`relative z-10 font-display italic leading-[1.1] mb-6 transition-colors duration-[400ms] ${
            isHovered ? 'text-cream' : 'text-ink'
          }`}
          style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontVariationSettings: '"opsz" 144, "SOFT" 0',
          }}
        >
          {hero}
        </h3>

        {/* Body */}
        <p
          className={`relative z-10 font-display italic text-lg leading-[1.7] mb-8 transition-colors duration-[400ms] ${
            isHovered ? 'text-cream' : 'text-soft-ink'
          }`}
          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
        >
          {body}
        </p>

        {/* Tag pills */}
        <div className="flex flex-wrap gap-2 mb-8 relative z-10">
          {tags.map((tag, idx) => (
            <div
              key={idx}
              className={`font-mono text-[10px] tracking-[0.08em] uppercase px-3 py-1.5 border transition-all duration-[400ms] ${
                isHovered
                  ? 'bg-cream border-cream text-ink'
                  : 'bg-transparent border-ink text-soft-ink'
              }`}
            >
              {tag}
            </div>
          ))}
        </div>

        {/* CTA arrow */}
        <div
          className={`flex items-center gap-3 relative z-10 font-mono text-[15px] tracking-[0.08em] uppercase font-bold transition-colors duration-[400ms] ${
            isHovered ? 'text-red' : 'text-ink'
          }`}
        >
          <div
            className="bg-red transition-all duration-[400ms]"
            style={{
              width: isHovered ? '60px' : '40px',
              height: '2px',
            }}
          />
          {ctaText}
        </div>
      </Link>
    </motion.div>
  );
}

export default function ChooseYourRead() {
  const sectionRef = useRef(null);
  const isVisible = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      id="choose-your-read"
      className="scroll-mt-16 relative w-full py-24 md:py-32 overflow-hidden bg-beige"
    >
      {/* Decorative oversized 01/02 numbers in background */}
      <div
        className="absolute top-12 left-0 pointer-events-none select-none text-red font-display italic font-black leading-none"
        style={{
          fontSize: 'clamp(12rem, 20vw, 24rem)',
          opacity: 0.04,
          fontVariationSettings: '"opsz" 144, "SOFT" 0',
        }}
      >
        01
      </div>
      <div
        className="absolute bottom-12 right-0 pointer-events-none select-none text-red font-display italic font-black leading-none"
        style={{
          fontSize: 'clamp(12rem, 20vw, 24rem)',
          opacity: 0.04,
          fontVariationSettings: '"opsz" 144, "SOFT" 0',
        }}
      >
        02
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">

        {/* Tag Bar (matches existing TagBar component visually but inline for layout flexibility) */}
        <div className="grid grid-cols-3 gap-4 pb-12 md:pb-16 font-mono text-xs tracking-[0.08em] uppercase">
          <div className="text-red">For The Reader</div>
          <div className="text-center text-ink">Choose Your Read</div>
          <div className="text-right text-ink">Two Lanes · One Story</div>
        </div>

        {/* Kicker + Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6 font-mono text-xs tracking-[0.08em] uppercase text-ink">
            <div className="w-[30px] h-[1.5px] bg-red" />
            Before You Scroll
            <div className="w-[30px] h-[1.5px] bg-red" />
          </div>

          <h2
            className="font-display italic text-ink leading-[1.1]"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontVariationSettings: '"opsz" 144, "SOFT" 0',
            }}
          >
            Both Versions Work
          </h2>
        </motion.div>

        {/* Two lane cards */}
        <div className="relative mb-12 md:mb-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <LaneCard
              delay={0.3}
              isVisible={isVisible}
              laneNumber="01"
              label="The Full Story"
              time="~12 Min"
              hero="The whole thing."
              body="Everything I'd say over coffee."
              tags={['Roots', 'Hustle', 'The Move', "What's Next", 'Closing']}
              ctaText="Read From The Top"
              ctaHref="#roots"
              accent="top"
            />

            <LaneCard
              delay={0.5}
              isVisible={isVisible}
              laneNumber="02"
              label="The Work"
              time="~5 Min"
              hero="Skip to the receipts."
              body="For the read where the work is the point."
              tags={['New York Life', 'Tech Mahindra', 'Tredence', "What's Next"]}
              ctaText="Jump To The Work"
              ctaHref="#hustle"
              accent="bottom"
            />
          </div>
        </div>

        {/* Escape hatch — LinkedIn / Resume */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="text-center pt-8 border-t border-ink/15"
        >
          <div className="mb-3 font-mono text-[11px] tracking-[0.12em] uppercase text-soft-ink/60">
            Or, just scanning?
          </div>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            
            <a>  href="https://linkedin.com/in/veer-sanghavi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-ink text-ink hover:bg-red hover:border-red hover:text-cream transition-colors duration-300 font-mono text-sm tracking-[0.08em] uppercase no-underline"
            
              → LinkedIn
            </a>
            
            <a>  href="/files/veer-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-ink text-ink hover:bg-red hover:border-red hover:text-cream transition-colors duration-300 font-mono text-sm tracking-[0.08em] uppercase no-underline"
            
              → Résumé PDF
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
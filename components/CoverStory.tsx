'use client';

import { MotionConfig, motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import PhotoCard from '@/components/PhotoCard';
import CoverStoryAlbum from '@/components/CoverStoryAlbum';
import { scrollToSection } from '@/lib/scrollToSection';

const EASE_FADE = [0.4, 0, 0.2, 1] as const;
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const OPSZ_144 = { fontVariationSettings: '"opsz" 144, "SOFT" 0' };
const OPSZ_72 = { fontVariationSettings: '"opsz" 72, "SOFT" 0' };

const LINKS = [
  { label: '→ Open fplcopilot.app', href: 'https://fplcopilot.app' },
  {
    label: '→ Blog 1 · The Model',
    href: 'https://medium.com/@veersanghavi8/luck-or-skill-what-it-takes-to-trust-an-fpl-backtest-8be0d9e637ed',
  },
  {
    label: '→ Blog 2 · The Agent',
    href: 'https://medium.com/@veersanghavi8/let-code-do-the-parts-that-must-be-right-83de6db606e6',
  },
  { label: '→ GitHub', href: 'https://github.com/veer64/fpl-copilot' },
];

// Same look as the site's existing buttons; the first Part I button and the "Try asking" button are red.
const BUTTON =
  'inline-flex items-center justify-center px-5 h-[46px] font-mono text-[13px] uppercase tracking-[0.03em] font-medium no-underline transition-colors duration-300';
const BUTTON_RED = 'bg-red text-cream hover:bg-ink';
const BUTTON_INK = 'bg-ink text-cream hover:bg-red';

const PROMPTS = ['Who should I captain?', 'Plan my next two transfers.', 'Is Saka fit?'];

const STRIP = [
  { label: 'BUILT', value: 'JUL → DEC 2026' },
  { label: 'ROLE', value: 'SOLO BUILD' },
  { label: 'STACK', value: 'CLAUDE SONNET 4.6 · LANGGRAPH · LIGHTGBM' },
  { label: 'STATUS', value: 'LIVE' },
];

const STEPS = [
  { no: '01', title: 'YOU ASK', body: '"Who should I captain?"' },
  { no: '02', title: 'THE AGENT PICKS A TOOL', body: 'Claude Sonnet 4.6 on LangGraph, 27 tools' },
  { no: '03', title: 'CODE WRITES THE ANSWER', body: "ten answer types are built by code from the model's numbers" },
  {
    no: '04',
    title: 'THE FACT-CHECKER READS IT',
    body: 'every name, team, price and injury status is checked against the data',
  },
  { no: '05', title: 'YOU DECIDE', body: 'nothing changes your squad until you say yes' },
];

const SEASONS = [
  { season: '2023-24', total: '2,387', average: '2,003', finish: 'Top 3.91%', gap: '+384', highlight: false },
  { season: '2024-25', total: '2,325', average: '2,008', finish: 'Top 10.70%', gap: '+317', highlight: false },
  { season: '2025-26', total: '2,279', average: '1,895', finish: 'Top 2.12%', gap: '+384', highlight: true },
];

// FIG. 03 scale: zero-based, full bar width = 2,500 points.
const RACE_MAX = 2500;
const toPoints = (s: string) => Number(s.replace(/,/g, ''));

const PROOF = [
  {
    stat: '13/30 → 26/30',
    copy: 'correct on a hard test set after ten answer types moved from the AI to code',
  },
  { stat: '224 · 0 wrong', copy: 'answers written by code, checked against the database' },
  {
    stat: '7 of 7',
    copy: 'known errors caught by the fact-checker, with 0 false alarms in a 574-answer test',
  },
];

// #C8102E is 2.85:1 on the tinted 2025-26 row; this lighter red of the same hue is 5.0:1 there.
const FINISH_HIGHLIGHT = 'text-[#F1556E]';

const PILLS = ['27 TOOLS', '$24 / MONTH TO RUN', '10 ANSWER TYPES WRITTEN BY CODE'];

// Small red "up" mark before a points gain.
function Up() {
  return (
    <span className="text-red not-italic text-[0.55em] align-[0.2em] mr-[0.3em]" aria-hidden="true">
      ▲
    </span>
  );
}

function fadeUp(inView: boolean, delay = 0, y = 24) {
  return {
    initial: { opacity: 0, y },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 0.7, delay, ease: EASE_FADE },
  };
}

export default function CoverStory() {
  // Part I
  const tagbarRef = useRef(null);
  const heroRef = useRef(null);
  const stripRef = useRef(null);
  const figureRef = useRef(null);
  const photoRef = useRef(null);
  const tryRef = useRef(null);
  // Part II
  const tagbar2Ref = useRef(null);
  const hero2Ref = useRef(null);
  const panelRef = useRef(null);
  const raceRef = useRef(null);
  const proofRef = useRef(null);
  const pillsRef = useRef(null);
  const footerRef = useRef(null);

  const tagbarInView = useInView(tagbarRef, { once: true, margin: '-80px' });
  const heroInView = useInView(heroRef, { once: true, margin: '-80px' });
  const stripInView = useInView(stripRef, { once: true, margin: '-80px' });
  const figureInView = useInView(figureRef, { once: true, margin: '-80px' });
  const photoInView = useInView(photoRef, { once: true, margin: '-80px' });
  const tryInView = useInView(tryRef, { once: true, margin: '-80px' });
  const tagbar2InView = useInView(tagbar2Ref, { once: true, margin: '-80px' });
  const hero2InView = useInView(hero2Ref, { once: true, margin: '-80px' });
  const panelInView = useInView(panelRef, { once: true, margin: '-80px' });
  const raceInView = useInView(raceRef, { once: true, margin: '-80px' });
  const proofInView = useInView(proofRef, { once: true, margin: '-80px' });
  const pillsInView = useInView(pillsRef, { once: true, margin: '-80px' });
  const footerInView = useInView(footerRef, { once: true, margin: '-80px' });

  // Bars are widths, not transforms, so MotionConfig does not cover them: with reduced motion they render full at once.
  const reduce = useReducedMotion() ?? false;
  const raceShown = reduce || raceInView;

  return (
    // reducedMotion="user": transforms (slides, lifts) jump straight to their end state when the OS asks for less motion.
    <MotionConfig reducedMotion="user">
      <div>
        {/* ============================================================
            COVER STORY · PART I · THE AGENT
            ============================================================ */}

        <motion.div
          ref={tagbarRef}
          className="px-6 sm:px-10 lg:px-16"
          initial={{ opacity: 0 }}
          animate={tagbarInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_FADE }}
        >
          <TagBar
            left={<span className="text-red font-medium">Cover Story</span>}
            center={<span className="text-red">FPL Copilot · Part I · The Agent</span>}
            right="NYC · Jul → Dec 2026"
          />
        </motion.div>

        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16 max-w-[1400px] mx-auto">
          {/* HERO */}
          <div ref={heroRef}>
            <motion.div className="mb-10 lg:mb-12" {...fadeUp(heroInView, 0.1)}>
              <Kicker>THE FLAGSHIP</Kicker>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-8">
                <motion.h2
                  className="font-display italic font-bold text-ink text-6xl sm:text-8xl lg:text-[7rem] leading-[1.05] tracking-[-0.02em]"
                  style={OPSZ_144}
                  initial={{ opacity: 0, y: 30 }}
                  animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.9, delay: 0.3, ease: EASE_OUT }}
                >
                  An AI agent for your FPL team, where <span className="text-red">code</span> writes the numbers.
                </motion.h2>
              </div>

              <motion.div
                className="lg:col-span-4 flex flex-col justify-end border-l-[1.5px] border-ink pl-6 py-2"
                {...fadeUp(heroInView, 0.6)}
              >
                <p
                  className="font-display italic font-normal text-soft-ink text-xl lg:text-2xl leading-[1.5] mb-6"
                  style={OPSZ_72}
                >
                  FPL Copilot answers questions about your own Fantasy Premier League team: who to captain, which
                  transfers to make, who is injured. An AI agent picks the tool. Code writes the numbers. A
                  fact-checker re-reads every reply.
                </p>
                <p className="font-display italic font-bold text-red text-xl lg:text-2xl leading-[1.4]" style={OPSZ_72}>
                  Live at fplcopilot.app.
                </p>
              </motion.div>
            </div>

            {/* Button row */}
            <motion.div className="mt-12 lg:mt-14 flex flex-wrap gap-3 lg:gap-4" {...fadeUp(heroInView, 0.8)}>
              {LINKS.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BUTTON} ${i === 0 ? BUTTON_RED : BUTTON_INK}`}
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Stat strip */}
          <motion.div
            ref={stripRef}
            className="mt-14 lg:mt-16 border-y border-dashed border-ink/40 grid grid-cols-2 lg:grid-cols-4"
            initial={{ opacity: 0 }}
            animate={stripInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_FADE }}
          >
            {STRIP.map((cell, i) => (
              <motion.div
                key={cell.label}
                className={`py-4 pr-4 ${i % 2 === 1 ? 'pl-4' : ''} ${i > 0 ? 'lg:pl-4' : ''} ${
                  i > 1 ? 'border-t border-dashed border-ink/40 lg:border-t-0' : ''
                }`}
                {...fadeUp(stripInView, 0.1 + i * 0.12, 12)}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">{cell.label}</div>
                <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">
                  {cell.value}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* FIG. 01 — HOW ONE QUESTION TRAVELS */}
          <motion.section
            ref={figureRef}
            className="mt-16 lg:mt-24 border-[1.5px] border-ink bg-cream px-8 md:px-12 pt-16 pb-10 md:pb-12 relative shadow-[8px_8px_0_#1A1410]"
            initial={{ opacity: 0, y: 40 }}
            animate={figureInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
          >
            <div className="absolute top-0 right-0 bg-ink text-cream font-mono text-[10px] px-3 py-1 uppercase tracking-widest">
              FIG. 01 · HOW ONE QUESTION TRAVELS
            </div>

            <ol className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-6">
              {STEPS.map((step, i) => (
                <motion.li key={step.no} className="relative flex gap-5 lg:block" {...fadeUp(figureInView, 0.25 + i * 0.12)}>
                  {i < STEPS.length - 1 && (
                    <>
                      {/* Dashed connector: down to the next step on mobile, across on desktop */}
                      <span
                        aria-hidden="true"
                        className="lg:hidden absolute left-6 top-14 -bottom-10 border-l-[1.5px] border-dashed border-ink/40"
                      />
                      <span
                        aria-hidden="true"
                        className="hidden lg:block absolute top-6 left-14 -right-6 border-t-[1.5px] border-dashed border-ink/40"
                      />
                    </>
                  )}

                  <div
                    className="w-12 h-12 flex-shrink-0 border-[1.5px] border-ink bg-beige flex items-center justify-center font-display italic font-black text-red text-xl"
                    style={OPSZ_72}
                  >
                    {step.no}
                  </div>

                  <div className="lg:mt-5">
                    <div className="font-mono text-[13px] uppercase tracking-[0.08em] font-bold text-ink leading-snug">
                      {step.title}
                    </div>
                    <p
                      className="mt-3 font-display italic font-normal text-ink text-base lg:text-lg leading-[1.5]"
                      style={OPSZ_72}
                    >
                      {step.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </motion.section>

          {/* THE STICKER ALBUM */}
          <div className="mt-16 lg:mt-24">
            <CoverStoryAlbum />
          </div>

          {/* FIG. 02 — The launch film, last frame · beside it on lg+, TRY ASKING */}
          <div className="mt-16 lg:mt-24 max-w-[960px] lg:max-w-none mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              ref={photoRef}
              className="lg:col-span-8"
              initial={{ opacity: 0, y: 40 }}
              animate={photoInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
            >
              <PhotoCard
                src="/photos/fpl-copilot-cover.jpg"
                alt="Last frame of the FPL Copilot launch film: the FPL Copilot logo, the address fplcopilot.app and the line Try it as a guest. No sign-up."
                width={960}
                height={540}
                label="COVER STORY"
                fig="FIG. 02"
                caption="The launch film, last frame."
              />
              <a
                href="https://lnkd.in/p/gA6rGuUq"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 font-display italic font-bold text-red text-lg lg:text-xl underline decoration-red/40 underline-offset-4 hover:decoration-red transition-colors"
                style={OPSZ_72}
              >
                → Watch the launch film on LinkedIn
              </a>
            </motion.div>

            <div ref={tryRef} className="lg:col-span-4">
              <motion.div {...fadeUp(tryInView, 0.1, 16)}>
                <Kicker>TRY ASKING</Kicker>
              </motion.div>
              <ul className="mt-6 lg:mt-8 space-y-4">
                {PROMPTS.map((prompt, i) => (
                  <motion.li
                    key={prompt}
                    className="font-display italic font-normal text-ink text-2xl lg:text-[1.75rem] leading-[1.35]"
                    style={OPSZ_72}
                    {...fadeUp(tryInView, 0.25 + i * 0.12, 16)}
                  >
                    <span className="text-red mr-2" aria-hidden="true">
                      →
                    </span>
                    {prompt}
                  </motion.li>
                ))}
              </ul>
              <motion.div className="mt-8 lg:mt-10" {...fadeUp(tryInView, 0.65, 16)}>
                <a href={LINKS[0].href} target="_blank" rel="noopener noreferrer" className={`${BUTTON} ${BUTTON_RED}`}>
                  {LINKS[0].label}
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* ============================================================
            COVER STORY · PART II · THE PROOF
            ============================================================ */}

        <motion.div
          ref={tagbar2Ref}
          className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24"
          initial={{ opacity: 0 }}
          animate={tagbar2InView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_FADE }}
        >
          <TagBar
            left={<span className="text-red font-medium">Cover Story</span>}
            center={<span className="text-red">FPL Copilot · Part II · The Proof</span>}
            right="Three-season backtest"
          />
        </motion.div>

        {/* pb-12 lg:pb-16: same gap to the Hustle TagBar as the end of Roots had on main */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16 max-w-[1400px] mx-auto">
          {/* HERO */}
          <div ref={hero2Ref}>
            <motion.div className="mb-10 lg:mb-12" {...fadeUp(hero2InView, 0.1)}>
              <Kicker>THE PROOF</Kicker>
            </motion.div>

            <motion.h2
              className="font-display italic font-bold text-ink text-6xl sm:text-8xl lg:text-[7rem] leading-[1.05] tracking-[-0.02em] max-w-[1150px]"
              style={OPSZ_144}
              initial={{ opacity: 0, y: 30 }}
              animate={hero2InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.9, delay: 0.3, ease: EASE_OUT }}
            >
              Three seasons, replayed <span className="text-red">deadline by deadline.</span>
            </motion.h2>
          </div>

          {/* DARK SCOREBOARD PANEL */}
          <motion.div
            ref={panelRef}
            className="mt-12 lg:mt-16 bg-ink text-cream shadow-[12px_12px_0_#C8102E] relative"
            initial={{ opacity: 0, y: 40 }}
            animate={panelInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
          >
            {/* Title + meta */}
            <div className="border-b-[1.5px] border-cream/15 px-8 lg:px-12 py-6 lg:py-7 flex flex-wrap items-end justify-between gap-4">
              <h3
                className="font-display italic font-black text-cream text-3xl lg:text-4xl leading-tight tracking-[-0.01em]"
                style={OPSZ_144}
              >
                The <span className="text-red">Season</span> Line.
              </h3>
              <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-cream/70 md:text-right max-w-[440px]">
                EACH DEADLINE REBUILT USING ONLY THE DATA THAT EXISTED THEN
              </div>
            </div>

            {/* FIG. 03 — THE SEASON RACE */}
            <div
              ref={raceRef}
              className="px-8 lg:px-12 pt-8 lg:pt-10 pb-8 lg:pb-10 border-b border-dashed border-cream/15"
            >
              <div className="mb-6 lg:mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <div className="font-mono text-[11px] uppercase tracking-widest font-bold text-red">
                  FIG. 03 · THE SEASON RACE
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-widest font-bold text-cream/80">
                  <span>
                    <span className="text-red" aria-hidden="true">
                      ■
                    </span>{' '}
                    FPL COPILOT
                  </span>
                  <span>
                    <span className="text-cream/40" aria-hidden="true">
                      ■
                    </span>{' '}
                    AVERAGE MANAGER
                  </span>
                </div>
              </div>

              <div className="space-y-6 lg:space-y-7">
                {SEASONS.map((row, i) => {
                  const delay = 0.2 + i * 0.15;
                  const grow = reduce ? { duration: 0 } : { duration: 0.9, delay, ease: EASE_OUT };
                  const bars = [
                    { key: 'model', value: row.total, fill: 'bg-red', text: 'text-cream' },
                    { key: 'average', value: row.average, fill: 'bg-cream/40', text: 'text-cream/70' },
                  ];
                  return (
                    <div key={row.season}>
                      <div className="mr-16 mb-2 flex items-baseline justify-between gap-4">
                        <span className="font-display italic font-bold text-cream text-xl lg:text-2xl" style={OPSZ_72}>
                          {row.season}
                        </span>
                        <motion.span
                          className="font-display italic font-bold text-cream text-xl lg:text-2xl"
                          style={OPSZ_72}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: raceShown ? 1 : 0 }}
                          transition={reduce ? { duration: 0 } : { duration: 0.4, delay: delay + 0.9, ease: EASE_FADE }}
                        >
                          <Up />
                          {row.gap}
                        </motion.span>
                      </div>
                      <div className="space-y-1.5">
                        {bars.map((bar) => (
                          <div key={bar.key} className="relative mr-16 h-5 lg:h-6 bg-cream/[0.06]">
                            <motion.div
                              className={`absolute inset-y-0 left-0 ${bar.fill}`}
                              initial={{ width: '0%' }}
                              animate={{ width: raceShown ? `${(toPoints(bar.value) / RACE_MAX) * 100}%` : '0%' }}
                              transition={grow}
                            >
                              <span
                                className={`absolute left-full top-1/2 -translate-y-1/2 ml-2 font-mono text-[13px] font-bold whitespace-nowrap ${bar.text}`}
                              >
                                {bar.value}
                              </span>
                            </motion.div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Table — scrolls inside its own wrapper on phones */}
            <div className="px-8 lg:px-12 pt-8 lg:pt-10 pb-6">
              <div className="overflow-x-auto" role="region" aria-label="Backtest results by season" tabIndex={0}>
                <table className="w-full min-w-[600px] text-left">
                  <thead>
                    <tr className="border-b border-cream/20">
                      <th
                        scope="col"
                        className="py-3 pl-4 pr-4 font-mono text-[12px] uppercase tracking-widest font-bold text-red whitespace-nowrap"
                      >
                        SEASON
                      </th>
                      <th
                        scope="col"
                        className="py-3 px-4 text-right font-mono text-[12px] uppercase tracking-widest font-bold text-cream whitespace-nowrap"
                      >
                        TOTAL
                      </th>
                      <th
                        scope="col"
                        className="py-3 px-4 text-right font-mono text-[12px] uppercase tracking-widest font-bold text-cream whitespace-nowrap"
                      >
                        FINISH
                      </th>
                      <th
                        scope="col"
                        className="py-3 pl-4 text-right font-mono text-[12px] uppercase tracking-widest font-bold text-cream whitespace-nowrap"
                      >
                        VS AVERAGE MANAGER
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {SEASONS.map((row, i) => {
                      const weight = row.highlight ? 'font-black' : 'font-bold';
                      return (
                        <motion.tr
                          key={row.season}
                          className={row.highlight ? '' : 'border-b border-dashed border-cream/15'}
                          style={row.highlight ? { backgroundColor: 'rgba(200, 16, 46, 0.15)' } : undefined}
                          initial={{ opacity: 0, x: 12 }}
                          animate={panelInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
                          transition={{ duration: 0.6, delay: 0.5 + i * 0.15, ease: EASE_FADE }}
                        >
                          <td
                            className={`py-5 pl-4 pr-4 whitespace-nowrap ${
                              row.highlight ? 'shadow-[inset_3px_0_0_#C8102E]' : ''
                            }`}
                          >
                            <span
                              className={`font-display italic ${weight} text-cream text-2xl lg:text-3xl leading-tight`}
                              style={OPSZ_72}
                            >
                              {row.season}
                            </span>
                          </td>
                          <td className="py-5 px-4 text-right whitespace-nowrap">
                            <span className={`font-display italic ${weight} text-cream text-3xl lg:text-4xl`} style={OPSZ_72}>
                              {row.total}
                            </span>
                          </td>
                          <td className="py-5 px-4 text-right whitespace-nowrap">
                            <span
                              className={`font-display italic ${weight} text-2xl lg:text-3xl ${
                                row.highlight ? FINISH_HIGHLIGHT : 'text-cream'
                              }`}
                              style={OPSZ_72}
                            >
                              {row.finish}
                            </span>
                          </td>
                          <td className="py-5 pl-4 text-right whitespace-nowrap">
                            <span className={`font-display italic ${weight} text-cream text-2xl lg:text-3xl`} style={OPSZ_72}>
                              {row.gap}
                            </span>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <motion.p
              className="px-8 lg:px-12 pb-10 font-display italic font-normal text-cream text-xl lg:text-2xl leading-[1.4]"
              style={OPSZ_72}
              {...fadeUp(panelInView, 1.0, 12)}
            >
              <span className="text-cream font-bold">
                <Up />
                +362
              </span>{' '}
              points a season over the average manager.
            </motion.p>

            {/* Three cards, dashed dividers between them */}
            <div ref={proofRef} className="border-t-[1.5px] border-cream/15 grid grid-cols-1 md:grid-cols-3">
              {PROOF.map((card, i) => (
                <motion.div
                  key={card.stat}
                  className={`px-8 lg:px-12 py-8 lg:py-10 ${
                    i > 0 ? 'border-t md:border-t-0 md:border-l border-dashed border-cream/30' : ''
                  }`}
                  {...fadeUp(proofInView, 0.2 + i * 0.15, 20)}
                >
                  <div
                    className="font-display italic font-black text-red text-4xl lg:text-5xl leading-[1.05] tracking-[-0.02em]"
                    style={OPSZ_144}
                  >
                    {card.stat}
                  </div>
                  <p className="mt-4 font-body text-cream/80 text-base leading-[1.6]">{card.copy}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Three pills */}
          <div ref={pillsRef} className="mt-10 flex flex-wrap gap-4 justify-center">
            {PILLS.map((pill, i) => (
              <motion.span
                key={pill}
                className="px-7 py-4 border-[1.5px] border-ink text-[15px] font-mono uppercase font-bold bg-ink text-cream tracking-widest"
                initial={{ opacity: 0, y: 12 }}
                animate={pillsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: EASE_FADE }}
              >
                <span className="text-red mr-2" aria-hidden="true">
                  ✓
                </span>
                {pill}
              </motion.span>
            ))}
          </div>

          {/* HAND-OFF */}
          <motion.div
            ref={footerRef}
            className="mt-16 lg:mt-20 flex flex-col md:flex-row justify-between items-start md:items-center pt-6 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={footerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, ease: EASE_FADE }}
          >
            <p
              className="font-display italic font-normal text-ink text-2xl lg:text-[1.75rem] leading-[1.4] max-w-[600px]"
              style={OPSZ_72}
            >
              That&apos;s the flagship. <span className="text-red font-bold">Turn the page</span> for the internships that
              led here.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#hustle')}
                className="inline-flex items-center justify-center gap-2 px-6 h-[44px] bg-ink text-cream font-mono text-[11px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span className="text-red">↓</span> ON TO THE INTERNSHIPS
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#roots')}
                className="inline-flex items-center justify-center gap-2 px-6 h-[44px] bg-ink text-cream font-mono text-[11px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span className="text-red">↑</span> BACK TO THE ROOTS
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
}

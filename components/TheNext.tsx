'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import PhotoCard from '@/components/PhotoCard';
import { scrollToSection } from '@/lib/scrollToSection';

const WORK = [
  { no: '01', text: 'Built a map-reduce pipeline for the Legal AI agent. No token-limit errors at any case size; tested on a 5M-token case.' },
  { no: '02', text: 'Turned legal reasoning requirements into prompts and agent workflows.' },
  { no: '03', text: <>Run 5 LLM components in the case management system, leading a <span className="whitespace-nowrap">3–4</span> engineer offshore team.</> },
];

export default function TheNext() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const workRef = useRef(null);
  const nextRef = useRef(null);
  const footerRef = useRef(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const photoInView = useInView(photoRef, { once: true, margin: '-80px' });
  const workInView = useInView(workRef, { once: true, margin: '-80px' });
  const nextInView = useInView(nextRef, { once: true, margin: '-80px' });
  const footerInView = useInView(footerRef, { once: true, margin: '-80px' });

  return (
    <section id="the-next" className="scroll-mt-16">

      {/* TagBar */}
      <motion.div
        className="px-6 sm:px-10 lg:px-16"
        initial={{ opacity: 0 }}
        animate={sectionInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <TagBar
          left={<><span className="text-ink">Chapter </span><span className="text-red font-medium">04</span></>}
          center={<span className="text-red">What&rsquo;s Next</span>}
          right="New York · December 2026"
        />
      </motion.div>

      {/* Main content */}
      <div ref={sectionRef} className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-3">

            {/* Kicker */}
            <motion.div
              className="mb-8 lg:mb-10"
              initial={{ opacity: 0, y: 24 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <Kicker>DECEMBER 2026 · EIGHT MONTHS IN</Kicker>
            </motion.div>

            {/* Headline composition: 04 + What's / — Next */}
            <div className="relative">
              <div className="flex items-start gap-4 lg:gap-8">
                <motion.span 
                  className="font-display italic font-black text-red text-[7rem] sm:text-[11rem] lg:text-[15rem] leading-[0.85] tracking-[-0.05em]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={sectionInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.9, delay: 0.35 }}
                >
                  04
                </motion.span>
                <motion.span 
                  className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1.1] tracking-[-0.03em] mt-4 lg:mt-8"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  initial={{ opacity: 0, x: -40 }}
                  animate={sectionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                  transition={{ duration: 0.8, delay: 0.55 }}
                >
                  What&rsquo;s
                </motion.span>
              </div>
              
              <motion.div
                className="ml-[7.5rem] lg:ml-[17rem] -mt-4 lg:-mt-6 flex items-baseline gap-3 lg:gap-5"
                initial={{ opacity: 0, y: 30 }}
                animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.85 }}
              >
                <span 
                  className="font-display italic font-black text-red text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1] tracking-[-0.03em]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                >
                  —
                </span>
                <span 
                  className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1] tracking-[-0.03em]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                >
                  Next
                </span>
              </motion.div>
            </div>

            {/* Body lead */}
            <motion.p
              className="font-display italic font-bold text-ink text-lg sm:text-xl lg:text-[1.5rem] leading-[1.4] tracking-[-0.003em] mt-12 lg:mt-16 max-w-[640px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              initial={{ opacity: 0, y: 24 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 1.1 }}
            >
              <span className="text-red">New York.</span> Eight months in the chair.<br />
              AI Engineer at the American Arbitration Association.
            </motion.p>

            {/* Stat strip */}
            <motion.div
              className="mt-10 lg:mt-14 max-w-[640px] border-y border-dashed border-ink/40 grid grid-cols-3"
              initial={{ opacity: 0 }}
              animate={sectionInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.4, delay: 1.3 }}
            >
              <motion.div
                className="py-4 pr-4"
                initial={{ opacity: 0, y: 12 }}
                animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, delay: 1.4 }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">LOCATION</div>
                <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">NEW YORK, NY</div>
              </motion.div>
              <motion.div
                className="py-4 px-4"
                initial={{ opacity: 0, y: 12 }}
                animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, delay: 1.52 }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">SINCE</div>
                <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">MAY 2026</div>
              </motion.div>
              <motion.div
                className="py-4 pl-4"
                initial={{ opacity: 0, y: 12 }}
                animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, delay: 1.64 }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">ROLE</div>
                <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">AI ENGINEER</div>
              </motion.div>
            </motion.div>

            {/* Pull quote panel */}
            <motion.div
              className="mt-10 lg:mt-14 max-w-[670px]"
              initial={{ opacity: 0, y: 30 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 1.85 }}
            >
              <div className="mb-4 lg:mb-6">
                <Kicker>IN ONE LINE</Kicker>
              </div>

              <p
                className="font-display italic font-normal text-ink text-2xl sm:text-3xl lg:text-[2rem] leading-[1.25] tracking-[-0.005em]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Pune <span className="text-red">→</span> Vellore <span className="text-red">→</span> Tempe <span className="text-red">→</span> <span className="text-red font-bold">New York.</span>
              </p>
            </motion.div>

            {/* The Work So Far */}
            <motion.div
              ref={workRef}
              className="mt-12 lg:mt-16 max-w-[760px] border-t border-dashed border-ink/40 pt-6"
              initial={{ opacity: 0, y: 24 }}
              animate={workInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-2">
                <Kicker>THE WORK SO FAR</Kicker>
              </div>
              <ol className="divide-y divide-dashed divide-ink/40">
                {WORK.map((item, i) => (
                  <motion.li
                    key={item.no}
                    className="flex items-baseline gap-4 lg:gap-6 py-5"
                    initial={{ opacity: 0, y: 12 }}
                    animate={workInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                  >
                    <span className="font-mono text-[13px] uppercase tracking-[0.05em] text-red font-medium shrink-0">{item.no}</span>
                    <p
                      className="font-display italic font-normal text-ink text-xl sm:text-2xl lg:text-[1.625rem] leading-[1.4] tracking-[-0.003em]"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      {item.text}
                    </p>
                  </motion.li>
                ))}
              </ol>
              <div className="border-b border-dashed border-ink/40"></div>
            </motion.div>

            {/* And Next */}
            <motion.div
              ref={nextRef}
              className="mt-10 lg:mt-14 max-w-[670px]"
              initial={{ opacity: 0, y: 30 }}
              animate={nextInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-4 lg:mb-6">
                <Kicker>AND NEXT</Kicker>
              </div>

              <p
                className="font-display italic font-normal text-ink text-2xl sm:text-3xl lg:text-[2rem] leading-[1.25] tracking-[-0.005em]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The next chapter is AI agents, built end to end. <span className="text-red font-bold">Open to conversations.</span>
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('#closing')}
                  className="inline-flex items-center justify-center gap-2 px-6 h-[44px] bg-ink text-cream font-mono text-[11px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span className="text-red">→</span> GET IN TOUCH
                </button>
                <a
                  href="/Files/Veer_Resume_AI.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 h-[44px] bg-ink text-cream font-mono text-[11px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity cursor-pointer no-underline"
                >
                  <span className="text-red">→</span> RÉSUMÉ PDF
                </a>
              </div>
            </motion.div>

          </div>

          {/* RIGHT COLUMN — Photo */}
          <motion.div
            ref={photoRef}
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={photoInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 40, scale: 0.96 }}
            transition={{ duration: 1.1, delay: 0.5 }}
          >
            <PhotoCard
              src="/photos/Veer%20NY.png"
              alt="Veer at the New York skyline, WTC, 2025"
              width={520}
              height={680}
              label="WHAT'S NEXT"
              fig="FIG. 04"
              caption={"NEW YORK · WTC · 2025"}
            />

            <p
              className="font-display italic font-bold text-red text-[20px] leading-[1.4] mt-3 max-w-[520px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              The skyline <span className="text-ink not-italic font-normal italic">from the other side.</span>
            </p>

          </motion.div>

        </div>

        {/* Footer line — CHAPTER 04 · STILL BEING WRITTEN + link back up to the Cover Story */}
        <motion.div
          ref={footerRef}
          className="mt-16 lg:mt-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-t-[1.5px] border-ink pt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={footerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
        >
          <div className="font-mono text-[16px] uppercase tracking-widest text-ink/50 font-medium">
            CHAPTER 04 · STILL BEING WRITTEN
          </div>
          <button
            type="button"
            onClick={() => scrollToSection('#cover-story')}
            className="font-display italic font-bold text-red text-[20px] leading-tight tracking-[-0.003em] cursor-pointer hover:underline underline-offset-4"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
          >
            ↑ The cover story
          </button>
        </motion.div>

      </div>
    </section>
  );
}
'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import { TredencePipelineDemo } from '@/components/TredenceAnimations';
import { scrollToSection } from '@/lib/scrollToSection';

export default function HustleTredence() {
  const tagbarRef = useRef(null);
  const heroRef = useRef(null);
  const pipelineRef = useRef(null);
  const finalLineRef = useRef(null);
  const closingRef = useRef(null);

  const tagbarInView = useInView(tagbarRef, { once: true, margin: '-80px' });
  const heroInView = useInView(heroRef, { once: true, margin: '-80px' });
  const pipelineInView = useInView(pipelineRef, { once: true, margin: '-80px' });
  const finalLineInView = useInView(finalLineRef, { once: true, margin: '-80px' });
  const closingInView = useInView(closingRef, { once: true, margin: '-80px' });

  return (
    <div>

      {/* HUSTLE FRAME — Tredence · The First Shot */}
      <div id="hustle-tredence" className="page-section" />

      {/* TagBar */}
      <motion.div
        ref={tagbarRef}
        className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24"
        initial={{ opacity: 0 }}
        animate={tagbarInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <TagBar
          left={
            <>
              <span className="text-ink">Feature </span>
              <span className="text-red font-medium">03</span>
              <span className="text-ink"> of 03</span>
            </>
          }
          center={<span className="text-red">CLINICAL NLP · THE FIRST REAL DATASET</span>}
          right="REMOTE · 2022 - 2023"
        />
      </motion.div>

      {/* Main content */}
      <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16 max-w-[1400px] mx-auto">

        {/* HERO */}
        <div ref={heroRef} className="mb-12 lg:mb-16">

          <motion.div
            className="mb-10 lg:mb-12 flex items-center gap-4 flex-wrap"
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="w-[40px] h-[2px] bg-red" />
            <span className="font-mono text-base lg:text-lg uppercase tracking-[0.15em] text-ink font-bold">
              Tredence
            </span>
            <span className="font-mono text-base lg:text-lg text-red font-bold">·</span>
            <span className="font-mono text-base lg:text-lg uppercase tracking-[0.15em] text-red font-bold">
              The First Shot
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

            <div className="lg:col-span-7">
              <motion.h2
                className="font-display italic font-black text-ink text-5xl sm:text-7xl lg:text-[6.5rem] leading-[0.95] tracking-[-0.03em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.9, delay: 0.3 }}
              >
                Clinical text,<br />
                <span className="text-red">classified.</span>
              </motion.h2>
            </div>

            <motion.div
              className="lg:col-span-5 flex items-end"
              initial={{ opacity: 0, y: 24 }}
              animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <p
                className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.5] tracking-[-0.003em]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                <span className="font-bold not-italic">My first internship.</span> Medical transcripts in, medical specialties out. Classical NLP — <span className="font-bold not-italic text-red">tokenize, tag, lemmatize, vectorize</span> — and a feature selection routine that earned its keep.
              </p>
            </motion.div>

          </div>
        </div>

        {/* FIG. 01 — THE PIPELINE */}
        <motion.div
          ref={pipelineRef}
          className="mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={pipelineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-3">
            <div className="font-mono text-[13px] uppercase tracking-widest font-bold text-ink">
              FIG. 01 · THE PIPELINE — CLEAN → PREPROCESS → SELECT → CLASSIFY
            </div>
            <div className="font-mono text-[13px] uppercase tracking-widest text-red font-bold">
              2,377 TRANSCRIPTS · 40 SPECIALTIES
            </div>
          </div>

          <TredencePipelineDemo />

          <div className="flex justify-between items-center mt-6 text-[13px] font-mono uppercase gap-4 flex-wrap">
            <div className="text-soft-ink tracking-widest">
              Dataset · MEDICAL TRANSCRIPTIONS (KAGGLE, sourced from MTSAMPLES.COM)
            </div>
            <div
              className="font-display italic text-ink text-[18px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              The method was classical. The limit wasn&apos;t the model.
            </div>
          </div>
        </motion.div>

        {/* FIG. 02 — THE FINAL LINE */}
        <motion.div
          ref={finalLineRef}
          className="mb-20 lg:mb-32"
          initial={{ opacity: 0, y: 40 }}
          animate={finalLineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.9 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-3">
            <div className="font-mono text-[13px] uppercase tracking-widest font-bold text-ink">
              FIG. 02 · THE FINAL LINE — RESULT · FINDING · TAKEAWAY
            </div>
            <div className="font-mono text-[13px] uppercase tracking-widest text-red font-bold">
              TREDENCE · 2022 – 2023
            </div>
          </div>

          <div className="bg-ink text-cream p-10 md:p-12 shadow-[8px_8px_0_#C8102E] border-[1.5px] border-ink">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">

              {/* Col 1 */}
              <motion.div
                className="flex flex-col border-b md:border-b-0 md:border-r-[1.5px] border-dashed border-cream/30 pb-7 md:pb-0 md:pr-7"
                initial={{ opacity: 0, y: 20 }}
                animate={finalLineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <div className="flex justify-between font-mono text-[13px] text-cream/50 mb-7 uppercase tracking-widest">
                  <span>WHAT WE MEASURED</span>
                  <span>03A</span>
                </div>

                <div
                  className="text-[40px] md:text-[48px] font-display font-black italic leading-[1] mb-5"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                >
                  <span className="block text-cream">99% on 2 classes.</span>
                  <span className="block text-red">75% on 3.</span>
                </div>

                <p
                  className="font-display italic text-lg leading-[1.5] text-cream/90 mt-auto"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Five classifiers tested across binary and multiclass settings. <span className="font-bold not-italic">All landed in a similar range</span> — and the ceiling dropped fast as classes were added.
                </p>
              </motion.div>

              {/* Col 2 */}
              <motion.div
                className="flex flex-col border-b md:border-b-0 md:border-r-[1.5px] border-dashed border-cream/30 pb-7 md:pb-0 md:px-7"
                initial={{ opacity: 0, y: 20 }}
                animate={finalLineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.7, delay: 0.55 }}
              >
                <div className="flex justify-between font-mono text-[13px] text-cream/50 mb-7 uppercase tracking-widest">
                  <span>WHAT WE FOUND</span>
                  <span>03B</span>
                </div>

                <h3
                  className="text-[28px] md:text-[34px] font-display font-bold italic leading-[1.1] mb-5"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  The overlap lived in the <span className="text-red">data.</span>
                </h3>

                <p className="font-body text-base leading-[1.6] text-cream/80 font-light mt-auto">
                  Cosine and Jaccard similarity showed many transcripts were near-identical across specialties. Doctors write about surgery and history <span className="font-medium text-cream">regardless of department.</span>
                </p>
              </motion.div>

              {/* Col 3 */}
              <motion.div
                className="flex flex-col md:pl-7"
                initial={{ opacity: 0, y: 20 }}
                animate={finalLineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.7, delay: 0.7 }}
              >
                <div className="flex justify-between font-mono text-[13px] text-cream/50 mb-7 uppercase tracking-widest">
                  <span>WHAT IT TAUGHT ME</span>
                  <span>03C</span>
                </div>

                <h3
                  className="text-[32px] md:text-[38px] font-display font-black italic leading-[1.1] mb-5 text-cream"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  <span className="text-red">Data quality</span> beats model choice.
                </h3>

                <p className="font-body text-base leading-[1.6] text-cream/80 font-light mt-auto">
                  Five different classifiers, one stubborn ceiling. <span className="text-red font-medium">The limit wasn&apos;t the model</span> — it was how cleanly the labels separated in the text.
                </p>
              </motion.div>

            </div>
          </div>
        </motion.div>

        {/* CLOSING TRANSITION */}
        <motion.div
          ref={closingRef}
          className="flex flex-col md:flex-row justify-between items-start md:items-center pt-6 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={closingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
        >
          <p
            className="font-display italic font-normal text-ink text-2xl lg:text-[1.75rem] leading-[1.4] max-w-[600px]"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
          >
            Three internships. <span className="text-red font-bold">One arc.</span>
          </p>

          <button
            type="button"
            onClick={() => scrollToSection('#research-shelf')}
            className="inline-flex items-center justify-center px-6 h-[44px] bg-ink text-cream font-mono text-[11px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span className="text-red">→</span>&nbsp;&nbsp;THE RESEARCH SHELF
          </button>
        </motion.div>

      </div>
    </div>
  );
}
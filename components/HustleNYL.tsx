'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import SectionBreak from '@/components/SectionBreak';
import {
  ModalityCard,
  DualEncoderAnimation,
  DynamicCutoffAnimation,
  OverlapVennAnimation,
} from '@/components/HustleAnimations';

// Reusable pattern: each major section gets its own in-view ref + animate object
function useSectionInView() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return { ref, isInView };
}

export default function HustleNYL() {
  // Independent in-view triggers per major section
  const tagbar = useSectionInView();
  const hero = useSectionInView();
  const modality = useSectionInView();
  const dualEncoder = useSectionInView();
  const sideBySide = useSectionInView();
  const finalLine = useSectionInView();

  // Common animation helper
  const fadeUp = (isInView: boolean, delay: number = 0, y: number = 24) => ({
    initial: { opacity: 0, y },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] as const },
  });

  return (
    <div>
      
      {/* ============================================================
          HUSTLE FRAME — NY Life · The Retrieval Engine
          (replaces previous NYL Pt I + Pt II)
          ============================================================ */}
      
      <div id="hustle-nyl" className="scroll-mt-16"></div>

      {/* TagBar */}
      <motion.div
        ref={tagbar.ref}
        className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24"
        initial={{ opacity: 0 }}
        animate={tagbar.isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <TagBar
          left={<><span className="text-ink">Feature </span><span className="text-red font-medium">01</span><span className="text-ink"> of 03</span></>}
          center={<span className="text-red">THE FIRST LONG READ</span>}
          right="NYC · SUMMER 2025"
        />
      </motion.div>

      {/* Main content */}
      <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16 max-w-[1400px] mx-auto space-y-24 lg:space-y-32">

        {/* HERO */}
        <section ref={hero.ref}>
          <motion.div
            className="mb-10 lg:mb-12 flex items-center gap-4 flex-wrap"
            {...fadeUp(hero.isInView, 0.1)}
          >
            <div className="w-[40px] h-[2px] bg-red" />
            <span className="font-mono text-base lg:text-lg uppercase tracking-[0.15em] text-ink font-bold">
              New York Life
            </span>
            <span className="font-mono text-base lg:text-lg text-red font-bold">·</span>
            <span className="font-mono text-base lg:text-lg uppercase tracking-[0.15em] text-red font-bold">
              The Retrieval Engine
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-8">
              <motion.h2
                className="font-display italic font-bold text-ink text-6xl sm:text-8xl lg:text-[7rem] leading-[1.05] tracking-[-0.02em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                initial={{ opacity: 0, y: 30 }}
                animate={hero.isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                Teaching a retriever to <span className="text-red italic">see</span> and <span className="text-red italic">read</span> at the same time.
              </motion.h2>
            </div>

            <motion.div
              className="lg:col-span-4 flex flex-col justify-end border-l-[1.5px] border-ink pl-6 py-2"
              {...fadeUp(hero.isInView, 0.6)}
            >
              <p
                className="font-display italic font-normal text-soft-ink text-xl lg:text-2xl leading-[1.5] mb-6"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                <span className="font-bold not-italic text-ink">The TL;DR:</span> Insurance PDFs are messy. Standard AI fails because it only reads text, ignoring layout. Vision AI fails because it doesn&apos;t deeply understand words.
              </p>
              <p className="font-mono text-[15px] text-red uppercase font-bold tracking-widest">
                The Solution ↓
              </p>
            </motion.div>
          </div>
        </section>

        {/* FIG. 01 — THE MODALITY GAP */}
        <motion.section
          ref={modality.ref}
          className="border-[1.5px] border-ink bg-cream p-8 md:p-12 relative shadow-[8px_8px_0_#1A1410]"
          initial={{ opacity: 0, y: 40 }}
          animate={modality.isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute top-0 right-0 bg-ink text-cream font-mono text-[10px] px-3 py-1 uppercase tracking-widest">
            Fig. 01 · The Modality Gap
          </div>

          <motion.h3
            className="font-display italic font-bold text-ink text-2xl lg:text-3xl mb-10 lg:mb-12 tracking-[-0.005em]"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            {...fadeUp(modality.isInView, 0.2)}
          >
            The Messy Reality of PDFs
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <motion.div {...fadeUp(modality.isInView, 0.4)}>
              <ModalityCard
                title="Text-Only Retrieval"
                subtitle="Standard Embeddings"
                icon="text"
                problem="Misses Layout & Meaning"
                description="Destroys spatial semantics like multi-column layouts, tables, and stamps."
                accent="ink"
              />
            </motion.div>
            <motion.div {...fadeUp(modality.isInView, 0.55)}>
              <ModalityCard
                title="Vision-Only Retrieval"
                subtitle="Image Embeddings"
                icon="vision"
                problem="Misses Semantic Depth"
                description="Fails to understand the dense semantic meaning and domain-specific jargon."
                accent="red"
              />
            </motion.div>
          </div>

          <motion.div
            className="mt-10 lg:mt-12 pt-6 lg:pt-8 border-t border-dashed border-ink/30 text-center"
            {...fadeUp(modality.isInView, 0.85)}
          >
            <p
              className="font-display italic text-lg lg:text-xl text-red"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              &ldquo;No single modality can fully understand these documents.&rdquo;
            </p>
          </motion.div>
        </motion.section>

        {/* THE DUAL-ENCODER SYSTEM */}
        <section ref={dualEncoder.ref}>
          <motion.div
            className="flex items-center gap-4 mb-10 lg:mb-12"
            {...fadeUp(dualEncoder.isInView, 0.1)}
          >
            <div className="w-12 h-[1.5px] bg-ink" />
            <h3
              className="font-display italic font-bold text-ink text-2xl lg:text-3xl tracking-[-0.005em]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              The Dual-Encoder System
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              className="lg:col-span-4 space-y-6"
              {...fadeUp(dualEncoder.isInView, 0.3)}
            >
              <p
                className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.5]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Instead of choosing one approach, we built a <span className="font-bold not-italic text-ink">parallel dual-encoder system</span>. Both encoders process the document simultaneously, and then <span className="font-bold not-italic text-red">their final similarity scores are fused together</span>.
              </p>

              <motion.div
                className="bg-ink text-cream p-8 shadow-[6px_6px_0_#C8102E]"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={dualEncoder.isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <h4 className="font-mono text-base uppercase tracking-widest text-red mb-5 font-bold">
                  The Interpolation Fusion
                </h4>
                <div
                  className="font-display italic text-3xl mb-3 text-center"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Final Score =
                </div>
                <div className="font-mono text-lg text-center bg-cream/10 py-4">
                  α · sim_vis + (1 − α) · sim_txt
                </div>
                <p className="text-base mt-5 text-cream/70 text-center leading-relaxed font-mono">
                  The interpolation weight (α) is tuned via grid search per document type.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              className="lg:col-span-8"
              initial={{ opacity: 0, x: 30 }}
              animate={dualEncoder.isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.0, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <DualEncoderAnimation />
            </motion.div>
          </div>
        </section>

        {/* SIDE-BY-SIDE: SCORE-DROP GATE + COMPLEMENTARY FIT */}
        <section ref={sideBySide.ref} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Score-Drop Gate (light card) */}
          <motion.div
            className="border-[1.5px] border-ink p-10 md:p-12 relative bg-cream"
            initial={{ opacity: 0, y: 30 }}
            animate={sideBySide.isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute -top-3 left-8 bg-beige px-2 font-mono text-[14px] uppercase tracking-widest font-bold text-red">
              Optimization
            </div>
            <h3
              className="font-display italic font-bold text-ink text-4xl mb-6 tracking-[-0.005em]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              The Score-Drop Gate
            </h3>
            <p
              className="font-display italic text-ink text-lg lg:text-xl leading-[1.55] mb-9"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              Instead of a fixed Top-K (which passes noise to the LLM), we detect the largest drop between ranked pages and dynamically cut the rest. <span className="text-red font-bold">Fewer pages, faster latency.</span>
            </p>
            <DynamicCutoffAnimation />
          </motion.div>

          {/* Complementary Fit (dark card) */}
          <motion.div
            className="border-[1.5px] border-ink p-10 md:p-12 bg-ink text-cream shadow-[8px_8px_0_#C8102E] relative"
            initial={{ opacity: 0, y: 30 }}
            animate={sideBySide.isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute -top-3 left-8 bg-ink px-2 font-mono text-[14px] uppercase tracking-widest font-bold text-red">
              Key Insight
            </div>
            <h3
              className="font-display italic font-bold text-cream text-4xl mb-6 tracking-[-0.005em]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              The Complementary Fit
            </h3>
            <p
              className="font-display italic text-cream/80 text-lg lg:text-xl leading-[1.55] mb-12"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              Even when both models had similar accuracy, they retrieved completely different pages. <span className="text-red font-bold">ColQwen caught layout, Titan caught semantics.</span>
            </p>
            <OverlapVennAnimation />
          </motion.div>
        </section>

        {/* THE FINAL LINE — dark card */}
        <section ref={finalLine.ref}>
          <motion.div
            className="bg-ink text-cream shadow-[12px_12px_0_#C8102E] relative"
            initial={{ opacity: 0, y: 40 }}
            animate={finalLine.isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >

            {/* Top metadata strip */}
            <div className="border-b-[1.5px] border-cream/15 px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                FIG. 04 · The Final Line
              </div>
              <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                Head-to-Head · Production Config
              </div>
              <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-red">
                α = 0.5 · Signed Off Aug 2025
              </div>
            </div>

            {/* Big numeral + headline + meta */}
            <div className="px-8 lg:px-12 pt-10 pb-8 flex flex-wrap items-start justify-between gap-8">
              <motion.div
                className="flex items-start gap-6"
                initial={{ opacity: 0, x: -20 }}
                animate={finalLine.isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  className="font-display italic font-black text-red text-6xl lg:text-7xl leading-none tracking-[-0.04em]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                >
                  03
                </div>
                <h3
                  className="font-display italic font-black text-cream text-4xl lg:text-5xl leading-[1.05] tracking-[-0.02em]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                >
                  The <span className="text-red">hybrid</span><br />opens the gap.
                </h3>
              </motion.div>

              <motion.div
                className="text-right"
                {...fadeUp(finalLine.isInView, 0.5)}
              >
                <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                  Full Eval Set
                </div>
                <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-red mt-1">
                  3 Models · 3 Metrics
                </div>
              </motion.div>
            </div>

            {/* Data table */}
            <div className="px-8 lg:px-12 pb-10">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-cream/20">
                    <th className="py-3 pr-4 font-mono text-[12px] uppercase tracking-widest font-bold text-red">
                      Model
                    </th>
                    <th className="py-3 px-4 text-right font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                      Recall@20
                    </th>
                    <th className="py-3 px-4 text-right font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                      Recall@30
                    </th>
                    <th className="py-3 pl-4 text-right font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                      Latency
                    </th>
                  </tr>
                </thead>
                <tbody>

                  {/* ColQwen row */}
                  <motion.tr
                    className="border-b border-dashed border-cream/15"
                    initial={{ opacity: 0, x: 12 }}
                    animate={finalLine.isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <td className="py-5 pr-4 align-top">
                      <div
                        className="font-display italic font-bold text-cream text-2xl lg:text-3xl leading-tight"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        ColQwen
                      </div>
                      <div className="font-mono text-[11px] uppercase tracking-widest font-medium text-cream/60 mt-1">
                        Vision Only
                      </div>
                    </td>
                    <td className="py-5 px-4 text-right">
                      <span
                        className="font-display italic font-bold text-cream text-3xl lg:text-4xl"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        77%
                      </span>
                    </td>
                    <td className="py-5 px-4 text-right">
                      <span
                        className="font-display italic font-bold text-cream text-3xl lg:text-4xl"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        81%
                      </span>
                    </td>
                    <td className="py-5 pl-4 text-right">
                      <span className="font-mono text-cream/40 text-xl">—</span>
                    </td>
                  </motion.tr>

                  {/* Titan V2 row */}
                  <motion.tr
                    className="border-b border-dashed border-cream/15"
                    initial={{ opacity: 0, x: 12 }}
                    animate={finalLine.isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.85, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <td className="py-5 pr-4 align-top">
                      <div
                        className="font-display italic font-bold text-cream text-2xl lg:text-3xl leading-tight"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        Titan V2
                      </div>
                      <div className="font-mono text-[11px] uppercase tracking-widest font-medium text-cream/60 mt-1">
                        Text Only
                      </div>
                    </td>
                    <td className="py-5 px-4 text-right">
                      <span
                        className="font-display italic font-bold text-cream text-3xl lg:text-4xl"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        79%
                      </span>
                    </td>
                    <td className="py-5 px-4 text-right">
                      <span
                        className="font-display italic font-bold text-cream text-3xl lg:text-4xl"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        82%
                      </span>
                    </td>
                    <td className="py-5 pl-4 text-right">
                      <span className="font-mono text-[12px] uppercase tracking-widest font-bold text-cream/50">
                        Baseline
                      </span>
                    </td>
                  </motion.tr>

                  {/* Hybrid row — highlighted */}
                  <motion.tr
                    className="relative"
                    style={{ backgroundColor: 'rgba(200, 16, 46, 0.15)' }}
                    initial={{ opacity: 0, x: 12 }}
                    animate={finalLine.isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, delay: 1.0, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <td className="py-5 pr-4 align-top">
                      <div
                        className="font-display italic font-bold text-red text-2xl lg:text-3xl leading-tight"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        → Hybrid
                      </div>
                      <div className="font-mono text-[11px] uppercase tracking-widest font-medium text-red mt-1">
                        α = 0.5 · Interpolated
                      </div>
                    </td>
                    <td className="py-5 px-4 text-right">
                      <span
                        className="font-display italic font-bold text-red text-3xl lg:text-4xl"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        82%
                      </span>
                      <span className="font-mono text-[11px] font-medium text-red ml-1 align-top">+3</span>
                    </td>
                    <td className="py-5 px-4 text-right">
                      <span
                        className="font-display italic font-bold text-red text-3xl lg:text-4xl"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        88%
                      </span>
                      <span className="font-mono text-[11px] font-medium text-red ml-1 align-top">+6</span>
                    </td>
                    <td className="py-5 pl-4 text-right">
                      <span
                        className="font-display italic font-bold text-red text-2xl lg:text-3xl"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        -800ms
                      </span>
                      <span className="font-mono text-[11px] font-medium text-red ml-1 align-top">-20%</span>
                    </td>
                  </motion.tr>

                </tbody>
              </table>
            </div>

          </motion.div>

          {/* 3 checkmark pills — stagger in left to right */}
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <motion.span
              className="px-7 py-4 border-[1.5px] border-ink text-[15px] font-mono uppercase font-bold bg-ink text-cream tracking-widest"
              initial={{ opacity: 0, y: 12 }}
              animate={finalLine.isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <span className="text-red mr-2">✓</span>Reduced Hallucinations
            </motion.span>
            <motion.span
              className="px-7 py-4 border-[1.5px] border-ink text-[15px] font-mono uppercase font-bold bg-ink text-cream tracking-widest"
              initial={{ opacity: 0, y: 12 }}
              animate={finalLine.isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.4, ease: [0.4, 0, 0.2, 1] }}
            >
              <span className="text-red mr-2">✓</span>Fewer Retrieved Pages
            </motion.span>
            <motion.span
              className="px-7 py-4 border-[1.5px] border-ink text-[15px] font-mono uppercase font-bold bg-ink text-cream tracking-widest"
              initial={{ opacity: 0, y: 12 }}
              animate={finalLine.isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.5, ease: [0.4, 0, 0.2, 1] }}
            >
              <span className="text-red mr-2">✓</span>Better LLM Grounding
            </motion.span>
          </div>
        </section>

        {/* SECTION BREAK — NYL → Tech Mahindra */}
        <SectionBreak label="Part II · Tech Mahindra" />

      </div>
    </div>
  );
}
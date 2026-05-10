'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import { scrollToSection } from '@/lib/scrollToSection';

export default function ResearchShelf() {
  const tagbarRef = useRef(null);
  const heroRef = useRef(null);
  const statStripRef = useRef(null);
  const catalogRef = useRef(null);
  const ctaRef = useRef(null);
  const footerRef = useRef(null);

  const tagbarInView = useInView(tagbarRef, { once: true, margin: '-80px' });
  const heroInView = useInView(heroRef, { once: true, margin: '-80px' });
  const statStripInView = useInView(statStripRef, { once: true, margin: '-80px' });
  const catalogInView = useInView(catalogRef, { once: true, margin: '-80px' });
  const ctaInView = useInView(ctaRef, { once: true, margin: '-80px' });
  const footerInView = useInView(footerRef, { once: true, margin: '-80px' });

  return (
    <div>

      {/* THE RESEARCH SHELF · Chapter 02 Closing */}
      <div id="research-shelf" className="scroll-mt-16"></div>

      {/* TagBar */}
      <motion.div
        ref={tagbarRef}
        className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24"
        initial={{ opacity: 0 }}
        animate={tagbarInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <TagBar
          left={<><span className="text-ink">Chapter </span><span className="text-red font-medium">02</span><span className="text-ink"> · Closing</span></>}
          center={<span className="text-red">The Research Shelf</span>}
          right="5 PAPERS · 2022 – 2024"
        />
      </motion.div>

      {/* Main content */}
      <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16 max-w-[1400px] mx-auto">

        {/* HERO */}
        <div ref={heroRef} className="mb-12 lg:mb-16">
          
          <motion.div
            className="flex items-center gap-4 mb-8 lg:mb-10"
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="w-[40px] h-[2px] bg-red"></div>
            <span className="font-mono text-base lg:text-lg text-red font-bold uppercase tracking-[0.15em]">
              THE BODY OF WORK, BRIEFLY
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            <div className="lg:col-span-7">
              <motion.h2
                className="font-display italic font-black text-ink text-6xl sm:text-7xl lg:text-[7.5rem] leading-[0.95] tracking-[-0.03em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.9, delay: 0.3 }}
              >
                The <span className="text-red">shelf.</span>
              </motion.h2>
            </div>

            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, y: 24 }}
              animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <p
                className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.5] tracking-[-0.003em]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Five papers between Vellore and the lab. <span className="font-bold not-italic">Three published, two whitepapers.</span> Different problems — clinical text, real faces, fake faces, tired faces, university operations — <span className="font-bold not-italic text-red">one collaborator across all of them.</span>
              </p>
            </motion.div>

          </div>
        </div>

        {/* TOP STAT STRIP — 4 cells */}
        <div ref={statStripRef} className="mb-12 lg:mb-16">
          <div className="bg-ink text-cream grid grid-cols-2 md:grid-cols-4 divide-x divide-cream/20">
            
            <motion.div
              className="p-6 md:p-8 flex items-baseline gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={statStripInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div
                className="font-display italic font-black text-red text-5xl lg:text-6xl leading-none"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                5
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest leading-tight">
                PAPERS<br />
                <span className="text-cream/60">2022 – 2024</span>
              </div>
            </motion.div>

            <motion.div
              className="p-6 md:p-8 flex items-baseline gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={statStripInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.22 }}
            >
              <div
                className="font-display italic font-black text-red text-5xl lg:text-6xl leading-none"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                3
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest leading-tight">
                PUBLISHED<br />
                <span className="text-cream/60">IEEE · IJRITCC</span>
              </div>
            </motion.div>

            <motion.div
              className="p-6 md:p-8 flex items-baseline gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={statStripInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.34 }}
            >
              <div
                className="font-display italic font-black text-red text-5xl lg:text-6xl leading-none"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                2
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest leading-tight">
                WHITEPAPER<br />
                <span className="text-cream/60">VIT · TECH M.</span>
              </div>
            </motion.div>

            <motion.div
              className="p-6 md:p-8 flex items-baseline gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={statStripInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.46 }}
            >
              <div
                className="font-display italic font-black text-red text-5xl lg:text-6xl leading-none"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                1
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest leading-tight">
                RECURRING<br />
                <span className="text-cream/60">CO-AUTHOR</span>
              </div>
            </motion.div>

          </div>
        </div>

        {/* FIG. 01 — THE CATALOG */}
        <motion.div
          ref={catalogRef}
          className="mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={catalogInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="border-[1.5px] border-ink bg-cream/40">

            {/* Header line */}
            <div className="border-b-[1.5px] border-ink py-3.5 px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 font-mono text-[13px] uppercase tracking-widest">
              <div className="font-bold text-ink">FIG. 01 · THE CATALOG</div>
              <div className="text-ink/60 hidden md:block">REVERSE CHRONOLOGICAL · NEWEST FIRST</div>
              <div className="text-red font-medium">COLLABORATIVE WORK</div>
            </div>

            {/* Paper rows — each fades in sequentially */}
            <div className="divide-y divide-ink/15">

              {/* No. 01 */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-6 lg:p-8 hover:bg-cream/70 transition-colors group"
                initial={{ opacity: 0, x: 16 }}
                animate={catalogInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-1 items-baseline">
                  <span
                    className="font-display italic font-black text-red text-3xl lg:text-4xl leading-none"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    2024
                  </span>
                </div>
                <div className="lg:col-span-9">
                  <div className="font-mono text-[12px] uppercase tracking-widest text-ink/50 mb-3">No. 01</div>
                  <h3
                    className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-[1.3] mb-3 tracking-[-0.005em]"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    A Retrieval-Augmented Generation (RAG) Chatbot personalized for VIT Vellore Operations
                  </h3>
                  <div className="font-mono text-[12px] uppercase tracking-widest text-ink/70">
                    VEER SANGHAVI · RASHI SOLANKI · VIT · <span className="text-red">FAISS</span> · <span className="text-red">LangChain</span> · <span className="text-red">GPT-3.5</span>
                  </div>
                </div>
                <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
                  
                <a    href= "/Files/RAG_Chatbot.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-2 hover:bg-ink transition-colors font-bold"
                  >
                    WHITEPAPER
                  </a>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-ink/50 text-left lg:text-right leading-tight">
                    VIT<br />INTERNAL
                  </div>
                </div>
              </motion.div>

              {/* No. 02 */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-6 lg:p-8 hover:bg-cream/70 transition-colors group"
                initial={{ opacity: 0, x: 16 }}
                animate={catalogInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                transition={{ duration: 0.6, delay: 0.42 }}
              >
                <div className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-1 items-baseline">
                  <span
                    className="font-display italic font-black text-red text-3xl lg:text-4xl leading-none"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    2024
                  </span>
                </div>
                <div className="lg:col-span-9">
                  <div className="font-mono text-[12px] uppercase tracking-widest text-ink/50 mb-3">No. 02</div>
                  <h3
                    className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-[1.3] mb-3 tracking-[-0.005em]"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    Detecting Synthetic Human Faces Generated by StyleGAN2
                  </h3>
                  <div className="font-mono text-[12px] uppercase tracking-widest text-ink/70">
                    VEER SANGHAVI · RASHI SOLANKI · TECH MAHINDRA · <span className="text-red">STYLEGAN2 INVERSION</span> · <span className="text-red">XGBOOST</span>
                  </div>
                </div>
                <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
                  
                <a    href="/Files/DeepFakePaper.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-2 hover:bg-ink transition-colors font-bold"
                  >
                    WHITEPAPER
                  </a>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-ink/50 text-left lg:text-right leading-tight">
                    MAKERS LAB<br />TECH MAHINDRA
                  </div>
                </div>
              </motion.div>

              {/* No. 03 */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-6 lg:p-8 hover:bg-cream/70 transition-colors group"
                initial={{ opacity: 0, x: 16 }}
                animate={catalogInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                transition={{ duration: 0.6, delay: 0.54 }}
              >
                <div className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-1 items-baseline">
                  <span
                    className="font-display italic font-black text-red text-3xl lg:text-4xl leading-none"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    2024
                  </span>
                </div>
                <div className="lg:col-span-9">
                  <div className="font-mono text-[12px] uppercase tracking-widest text-ink/50 mb-3">No. 03</div>
                  <h3
                    className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-[1.3] mb-3 tracking-[-0.005em]"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    Enhancing Driver Safety: Real-Time Drowsiness Detection through Eye Aspect Ratio and CNN-Based Eye State Analysis
                  </h3>
                  <div className="font-mono text-[12px] uppercase tracking-widest text-ink/70">
                    VIT UNDERGRADUATE RESEARCH · <span className="text-red">OPENCV</span> · <span className="text-red">KERAS</span> · <span className="text-red">CNN</span>
                  </div>
                </div>
                <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
                  
                <a    href="https://ieeexplore.ieee.org/document/10467769"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-2 hover:bg-ink transition-colors font-bold"
                  >
                    PUBLISHED
                  </a>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-ink/50 text-left lg:text-right leading-tight">
                    IEEE<br />CONFERENCE
                  </div>
                </div>
              </motion.div>

              {/* No. 04 */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-6 lg:p-8 hover:bg-cream/70 transition-colors group"
                initial={{ opacity: 0, x: 16 }}
                animate={catalogInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                transition={{ duration: 0.6, delay: 0.66 }}
              >
                <div className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-1 items-baseline">
                  <span
                    className="font-display italic font-black text-red text-3xl lg:text-4xl leading-none"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    2023
                  </span>
                </div>
                <div className="lg:col-span-9">
                  <div className="font-mono text-[12px] uppercase tracking-widest text-ink/50 mb-3">No. 04</div>
                  <h3
                    className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-[1.3] mb-3 tracking-[-0.005em]"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    Clinical Text Classification Using Sequential Forward Selection
                  </h3>
                  <div className="font-mono text-[12px] uppercase tracking-widest text-ink/70">
                    DR. RAJKUMAR R. · VEER SANGHAVI · DR. JOLLY MASIH · RASHI SOLANKI · <span className="text-red">NLTK</span> · <span className="text-red">TF-IDF</span> · <span className="text-red">CATBOOST</span>
                  </div>
                </div>
                <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
                  
                <a    href="https://ieeexplore.ieee.org/document/10467762"
                      target="_blank"                        
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-2 hover:bg-ink transition-colors font-bold"
                  >
                    PUBLISHED
                  </a>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-ink/50 text-left lg:text-right leading-tight">
                    ICIITCEE<br />IEEE
                  </div>
                </div>
              </motion.div>

              {/* No. 05 */}
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-6 lg:p-8 hover:bg-cream/70 transition-colors group"
                initial={{ opacity: 0, x: 16 }}
                animate={catalogInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                transition={{ duration: 0.6, delay: 0.78 }}
              >
                <div className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-1 items-baseline">
                  <span
                    className="font-display italic font-black text-red text-3xl lg:text-4xl leading-none"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    2023
                  </span>
                </div>
                <div className="lg:col-span-9">
                  <div className="font-mono text-[12px] uppercase tracking-widest text-ink/50 mb-3">No. 05</div>
                  <h3
                    className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-[1.3] mb-3 tracking-[-0.005em]"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    Data Sharing based on Facial Recognition Clusters
                  </h3>
                  <div className="font-mono text-[12px] uppercase tracking-widest text-ink/70">
                    VIT UNDERGRADUATE RESEARCH · <span className="text-red">FACENET</span> · <span className="text-red">CLUSTERING</span> · <span className="text-red">IMAGE MATCHING</span>
                  </div>
                </div>
                <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
                  
                <a    href="https://ijritcc.org/index.php/ijritcc/article/view/9243"
                      target="_blank"                        
                      rel="noopener noreferrer"    
                      className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-2 hover:bg-ink transition-colors font-bold"
                  >
                    PUBLISHED
                  </a>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-ink/50 text-left lg:text-right leading-tight">
                    IJRITCC<br />JOURNAL
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </motion.div>

        {/* CHAPTER 03 CTA PANEL */}
        <motion.div
          ref={ctaRef}
          className="mb-10 lg:mb-12"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={ctaInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.98 }}
          transition={{ duration: 0.9 }}
        >
          <div className="bg-ink text-cream shadow-[8px_8px_0_#C8102E] border-[1.5px] border-ink p-10 md:p-14 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">

            <div className="flex items-start gap-6 lg:gap-10">
              <span
                className="font-display italic font-black text-red text-7xl lg:text-[9rem] leading-none tracking-[-0.03em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                03
              </span>
              <div className="flex flex-col gap-3 max-w-[700px]">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-[30px] h-[2px] bg-red"></div>
                  <span className="font-mono text-[13px] uppercase tracking-widest text-red font-bold">
                    CHAPTER 03 · THE MOVE
                  </span>
                </div>
                <h3
                  className="font-display italic font-black text-cream text-4xl lg:text-[3rem] leading-[1.05] tracking-[-0.01em]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  From Vellore to <span className="text-red">Tempe.</span>
                </h3>
                <p
                  className="font-display italic font-normal text-cream/85 text-lg lg:text-xl leading-[1.5] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  <span className="font-bold not-italic text-cream">August 2024.</span> The first time on the other side of the planet. ASU. The shift from doing data science to deciding where to point it.
                </p>
              </div>
            </div>

            <button
                type="button"
                onClick={() => scrollToSection('#the-move')}
                className="inline-flex items-center justify-center px-7 lg:px-9 h-[60px] bg-cream text-ink font-mono text-[14px] uppercase tracking-[0.05em] font-bold hover:bg-red hover:text-cream transition-colors whitespace-nowrap cursor-pointer"
            >
                BEGIN CHAPTER 03 →
            </button>

          </div>
        </motion.div>

        {/* FOOTER LINE */}
        <motion.div
          ref={footerRef}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={footerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
        >
          <div className="font-mono text-[13px] uppercase tracking-widest text-ink/50 font-medium">
            END · CHAPTER 02 · HUSTLE &amp; RECEIPTS
          </div>
          <div
            className="font-display italic font-bold text-ink text-lg lg:text-xl leading-tight tracking-[-0.003em]"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
          >
            Three internships. Five papers. <span className="text-red">One arc.</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
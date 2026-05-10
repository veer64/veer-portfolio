'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import PhotoCard from '@/components/PhotoCard';

export default function TheMove() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const footerRef = useRef(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const photoInView = useInView(photoRef, { once: true, margin: '-80px' });
  const footerInView = useInView(footerRef, { once: true, margin: '-80px' });

  return (
    <section id="the-move" className="scroll-mt-16">

      {/* TagBar */}
      <motion.div
        className="px-6 sm:px-10 lg:px-16"
        initial={{ opacity: 0 }}
        animate={sectionInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <TagBar
          left={<><span className="text-ink">Chapter </span><span className="text-red font-medium">03</span></>}
          center={<span className="text-red">The Move</span>}
          right="Tempe, Arizona · Aug 2024 — May 2026"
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
              <Kicker>AUGUST 2024 · LANDED</Kicker>
            </motion.div>

            {/* Headline composition: 03 + The / — Move */}
            <div className="relative">
              <div className="flex items-start gap-4 lg:gap-8">
                <motion.span 
                  className="font-display italic font-black text-red text-[7rem] sm:text-[11rem] lg:text-[15rem] leading-[0.85] tracking-[-0.05em]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={sectionInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.9, delay: 0.35 }}
                >
                  03
                </motion.span>
                <motion.span 
                  className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1.1] tracking-[-0.03em] mt-4 lg:mt-8"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  initial={{ opacity: 0, x: -40 }}
                  animate={sectionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                  transition={{ duration: 0.8, delay: 0.55 }}
                >
                  The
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
                  Move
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
              ASU. <span className="text-red">The friends in this photo.</span><br />
              A dorm, and a stack of textbooks I didn&apos;t always open.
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
                <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">TEMPE, AZ</div>
              </motion.div>
              <motion.div
                className="py-4 px-4"
                initial={{ opacity: 0, y: 12 }}
                animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, delay: 1.52 }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">YEARS</div>
                <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">2024 – 2026</div>
              </motion.div>
              <motion.div
                className="py-4 pl-4"
                initial={{ opacity: 0, y: 12 }}
                animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, delay: 1.64 }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">WHAT</div>
                <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">THE OTHER HALF</div>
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
                I came in good at the technical side. <span className="text-red font-bold underline decoration-red decoration-2 underline-offset-4">The other half</span> is what I picked up here.
              </p>
            </motion.div>

            {/* What I picked up */}
            <motion.div
              className="mt-12 lg:mt-16 max-w-[760px] border-t border-dashed border-ink/40 pt-6"
              initial={{ opacity: 0, y: 24 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 2.1 }}
            >
              <div className="mb-4">
                <Kicker>WHAT I PICKED UP</Kicker>
              </div>
              <p className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium leading-[1.8]">
                A/B TESTING · EXPERIMENTATION · STATS &amp; PROBABILITY · ANALYTICAL REASONING · BUSINESS/PRODUCT SENSE
              </p>
              <div className="mt-6 border-b border-dashed border-ink/40"></div>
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
              src="/photos/ASU%20friends.png"
              alt="The ASU group, photographed in a mirror in Sedona, 2025"
              width={520}
              height={680}
              label="THE MOVE"
              fig="FIG. 03"
              caption={"THE GROUP · SEDONA · 2025"}
            />

            <p
              className="font-display italic font-normal text-ink text-[20px] leading-[1.4] mt-3 max-w-[520px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              <span className="text-red font-bold italic">This is just where</span> I am right now.
            </p>

          </motion.div>

        </div>

        {/* Footer line */}
        <motion.div
          ref={footerRef}
          className="mt-16 lg:mt-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-t-[1.5px] border-ink pt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={footerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
        >
          <div className="font-mono text-[16px] uppercase tracking-widest text-ink/50 font-medium">
            END · CHAPTER 03 · THE MOVE
          </div>
          <Link
            href="#the-next"
            scroll={false}
            className="font-display italic font-bold text-red text-[20px] leading-tight tracking-[-0.003em] hover:opacity-80 transition-opacity inline-flex items-center gap-2"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
          >
            To be Continued. <span className="text-red">↓</span>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
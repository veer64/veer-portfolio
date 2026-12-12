'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import PhotoCard from '@/components/PhotoCard';
import { scrollToSection } from '@/lib/scrollToSection';

export default function RootsReceipts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const fadeUp = (delay: number = 0, y: number = 24) => ({
    initial: { opacity: 0, y },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] as const },
  });

  return (
    <div ref={ref}>
      <motion.div
        className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <TagBar
          left={
            <>
              <span className="text-ink">CHAPTER </span>
              <span className="text-red font-medium">01</span>
            </>
          }
          center={<span className="text-red">Part III · The Closing</span>}
          right="Vellore Institute of Technology · 2020–2024"
        />
      </motion.div>

      <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
        <motion.div className="mb-8 lg:mb-10" {...fadeUp(0.2)}>
          <Kicker>THE RECEIPTS · IN ORDER</Kicker>
        </motion.div>

        <motion.p
          className="font-display italic font-bold text-ink text-3xl sm:text-5xl lg:text-[4rem] leading-[1.1] tracking-[-0.02em] max-w-[1200px]"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Four years. <span className="text-red">Four milestones.</span>
        </motion.p>

        <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="font-display italic font-black text-red text-5xl lg:text-[4rem] leading-none tracking-[-0.02em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              20
            </motion.div>

            <div className="mt-4 border-t-[1.5px] border-ink" />

            <h4 className="font-display font-semibold text-ink text-lg lg:text-xl leading-tight mt-4 tracking-[-0.003em]">
              VIT · Year One
            </h4>

            <p className="font-body text-soft-ink text-[16px] leading-[1.5] mt-3">
              Computer Science, wide-eyed. First loss function that actually trained.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="font-display italic font-black text-red text-5xl lg:text-[4rem] leading-none tracking-[-0.02em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              22
            </motion.div>

            <div className="mt-4 border-t-[1.5px] border-ink" />

            <h4 className="font-display font-semibold text-ink text-lg lg:text-xl leading-tight mt-4 tracking-[-0.003em]">
              Tredence · First Shot
            </h4>

            <p className="font-body text-soft-ink text-[16px] leading-[1.5] mt-3">
              Built a <span className="text-red font-bold italic">clinical NLP classifier</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="font-display italic font-black text-red text-5xl lg:text-[4rem] leading-none tracking-[-0.02em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            >
              23
            </motion.div>

            <div className="mt-4 border-t-[1.5px] border-ink" />

            <h4 className="font-display font-semibold text-ink text-lg lg:text-xl leading-tight mt-4 tracking-[-0.003em]">
              <a
                href="#research-shelf"
                className="hover:text-red transition-colors no-underline"
              >
                Three Papers Published
              </a>
            </h4>

            <p className="font-body text-soft-ink text-[16px] leading-[1.5] mt-3">
              Clinical text classification, Drowsiness detection, Facial clustering —{' '}
              <span className="text-red font-bold italic">three in a year</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="font-display italic font-black text-red text-5xl lg:text-[4rem] leading-none tracking-[-0.02em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
            >
              24
            </motion.div>

            <div className="mt-4 border-t-[1.5px] border-ink" />

            <h4 className="font-display font-semibold text-ink text-lg lg:text-xl leading-tight mt-4 tracking-[-0.003em]">
              Tech Mahindra · Breakthrough
            </h4>

            <p className="font-body text-soft-ink text-[16px] leading-[1.5] mt-3">
              <span className="text-red font-bold italic">Deepfake detection</span>. Real images vs. AI-generated.
            </p>
          </motion.div>
        </div>

        <div className="mt-20 lg:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <motion.div className="mb-6 lg:mb-8" {...fadeUp(1.6)}>
              <Kicker>BUT THE REAL RECEIPT</Kicker>
            </motion.div>

            <p
              className="font-display italic font-black text-ink text-5xl sm:text-6xl lg:text-[4.75rem] leading-[0.95] tracking-[-0.02em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
            >
              <motion.span
                className="block text-red"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.75, ease: [0.16, 1, 0.3, 1] }}
              >
                The three
              </motion.span>

              <motion.span
                className="block"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.9, ease: [0.16, 1, 0.3, 1] }}
              >
                who made
              </motion.span>

              <motion.span
                className="block"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 2.05, ease: [0.16, 1, 0.3, 1] }}
              >
                the same leap.
              </motion.span>
            </p>

            <motion.div className="mt-16 lg:mt-20" {...fadeUp(2.3)}>
              <div className="font-mono text-[11px] uppercase tracking-[0.035em] text-red font-medium">
                END OF CHAPTER 01
              </div>

              <div className="mt-2 flex items-center gap-6 flex-wrap">
                <h3
                  className="font-display italic font-black text-ink text-4xl lg:text-5xl leading-tight tracking-[-0.01em]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Roots planted.
                </h3>

                <button
                  type="button"
                  onClick={() => scrollToSection('#cover-story')}
                  className="ml-20 inline-flex items-center justify-center px-5 h-[46px] bg-ink text-cream font-mono text-[13px] uppercase tracking-[0.03em] font-medium hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span className="text-red">★ →</span>&nbsp;<span>THE COVER STORY</span>
                </button>
              </div>
            </motion.div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.97 }}
              animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ duration: 1.1, delay: 1.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <PhotoCard
                src="/photos/veer%20rashi%20nandhu.png"
                alt="Veer with two friends from VIT, class of 2024"
                width={540}
                height={405}
              />
            </motion.div>

            <motion.div
              className="mt-6 max-w-[540px]"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 2.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="font-mono text-[15px] uppercase tracking-[0.025em] text-ink font-medium">
                VELLORE · CLASS OF &apos;24 · THREE OF US
              </div>

              <p
                className="font-display italic font-normal text-ink text-xl leading-[1.5] mt-3"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The Liverpool crest wasn&apos;t planned.{' '}
                <span className="text-red font-bold italic">Neither was any of this.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
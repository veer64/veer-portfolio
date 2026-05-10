'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import PhotoCard from '@/components/PhotoCard';

export default function RootsBrother() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  // Helper for staggered fade-up animation
  const fadeUp = (delay: number = 0, y: number = 24) => ({
    initial: { opacity: 0, y },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] as const },
  });

  return (
    <div ref={ref}>
        
      {/* TagBar specific to Roots / Frame 1 */}
      <motion.div
        className="px-6 sm:px-10 lg:px-16"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <TagBar
          left={<><span className="text-ink">CHAPTER </span><span className="text-red font-bold">01</span></>}
          center="THE INDIA YEARS"
          right="Pune · Vellore · 2002–2024"
        />
      </motion.div>

      {/* Main content */}
      <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-3">

            {/* Kicker */}
            <motion.div className="mb-8 lg:mb-10" {...fadeUp(0.2)}>
              <Kicker>WHERE IT ALL BEGAN</Kicker>
            </motion.div>

            {/* Headline composition: 01 + Roots / & Origins */}
            <div className="relative">
              {/* Top row: 01 (red) and Roots (ink) side by side */}
              <div className="flex items-start gap-4 lg:gap-8">
                <motion.span 
                  className="font-display italic font-black text-red text-[7rem] sm:text-[11rem] lg:text-[15rem] leading-[0.85] tracking-[-0.05em]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  01
                </motion.span>
                <motion.span 
                  className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1.1] tracking-[-0.03em] mt-4 lg:mt-8"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  initial={{ opacity: 0, x: -40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  Roots
                </motion.span>
              </div>
              
              {/* Red rule between Roots and & Origins */}
              <motion.div
                className="w-[55px] h-[3px] bg-red mt-2 mb-2 lg:mt-3 lg:mb-3 ml-[6.5rem] lg:ml-[14rem]"
                aria-hidden="true"
                initial={{ scaleX: 0, originX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.85, ease: [0.4, 0, 0.2, 1] }}
              />
              
              {/* Bottom row: & Origins, indented to align under "Roots" */}
              <div className="ml-[7.5rem] lg:ml-[17rem] -mt-4 lg:-mt-6">
                <motion.span 
                  className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1] tracking-[-0.03em]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
                >
                  &amp; Origins
                </motion.span>
              </div>
            </div>

            {/* Body lead — two lines with stagger */}
            <p
              className="font-display italic font-normal text-ink text-lg sm:text-xl lg:text-2xl leading-[1.6] tracking-[-0.003em] mt-10 lg:mt-14 max-w-[640px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 1.3, ease: [0.4, 0, 0.2, 1] }}
              >
                Before the code, <span className="text-red font-bold">there was a court.</span>
              </motion.span>
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 1.45, ease: [0.4, 0, 0.2, 1] }}
              >
                Before the models, there was a brother.
              </motion.span>
            </p>

            {/* Stat strip — three cells reveal in sequence */}
            <motion.div
              className="mt-10 lg:mt-14 max-w-[640px] border-y-[1px] border-solid border-ink grid grid-cols-3"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 1.65 }}
            >
              <motion.div
                className="py-4 pr-4"
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.7, ease: [0.4, 0, 0.2, 1] }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">LOCATION</div>
                <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">INDIA</div>
              </motion.div>
              <motion.div
                className="py-4 px-4"
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.82, ease: [0.4, 0, 0.2, 1] }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">YEARS</div>
                <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">2002 – 2024</div>
              </motion.div>
              <motion.div
                className="py-4 pl-4"
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.94, ease: [0.4, 0, 0.2, 1] }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">CAST</div>
                <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">NISHANT · MUMMY &amp; DADDY · ME</div>
              </motion.div>
            </motion.div>

            {/* Pull quote panel */}
            <motion.div
              className="mt-10 lg:mt-14 max-w-[670px]"
              {...fadeUp(2.15, 30)}
            >
              <div className="mb-4 lg:mb-6">
                <Kicker>IN ONE LINE</Kicker>
              </div>

              <p
                className="font-display italic font-normal text-ink text-2xl sm:text-3xl lg:text-[2rem] leading-[1.25] tracking-[-0.005em]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                My brother put a <span className="text-red font-bold">basketball</span> in my hand and a dataset on my screen. I never stopped dribbling either one.
              </p>

              <div className="mt-6 w-[99px] h-[3px] bg-red" aria-hidden="true"></div>
              <p className="font-mono text-[11px] uppercase tracking-[0.03em] text-ink font-medium mt-3">
                — FOR <span className="text-red">NISHANT</span>
              </p>
            </motion.div>

          </div>

          {/* RIGHT COLUMN — Photo */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <PhotoCard
              src="/photos/Nishant-Veer-Kashmir.png"
              alt="Nishant and Veer in Kashmir, around 2010"
              width={480}
              height={640}
              label="CHAPTER 01"
              fig="FIG. 02"
              caption={"NISHANT · VEER · KASHMIR · ~2010"}
            />

            <p
              className="font-display italic font-normal text-ink text-[20px] leading-[1.4] mt-3 max-w-[520px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              <span className="text-red font-bold">The first person</span> who showed me something was cool before the world decided it was.
            </p>

          </motion.div>

        </div>
      </div>
    </div>
  );
}
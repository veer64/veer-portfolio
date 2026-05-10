'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import PhotoCard from '@/components/PhotoCard';

export default function RootsSophomoreSenior() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div ref={ref}>
      
      {/* TagBar */}
      <motion.div
        className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <TagBar
          left={<><span className="text-ink">CHAPTER </span><span className="text-red font-medium">01</span></>}
          center={<span className="text-red">Part II · The Sharpening</span>}
          right="Vellore Institute of Technology · 2020–2024"
        />
      </motion.div>

      <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
        
        {/* Kicker */}
        <motion.div
          className="mb-8 lg:mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <Kicker>FOUR YEARS OF VELLORE</Kicker>
        </motion.div>

        {/* Headline — fades up */}
        <motion.p
          className="font-display italic font-normal text-ink text-3xl sm:text-5xl lg:text-[4rem] leading-[1.1] tracking-[-0.02em] max-w-[1200px]"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Arrived as an 18-year-old with a basketball. Left with{' '}
          <span className="text-red font-bold">three papers</span>,{' '}
          <span className="text-red font-bold">two internships</span>, and a builder&apos;s instinct.
        </motion.p>

        <div className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* SOPHOMORE — slides in from left */}
          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.97 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 1.0, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <PhotoCard
              src="/photos/vit%20friends%20sophomore.png"
              alt="VIT friends, sophomore year (2022)"
              width={540}
              height={400}
              label="2022 · SOPHOMORE"
            />
            
            <motion.div
              className="mt-6 max-w-[540px]"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 1.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="border-t-[1.5px] border-ink"></div>
              <div className="font-mono text-[16px] uppercase tracking-[0.05em] text-red font-medium mt-3">
                WHO I ARRIVED AS
              </div>
              <p
                className="font-display italic font-normal text-ink text-[20px] leading-[1.4] mt-3"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                An 18-year-old from Pune with a basketball, a laptop, and{' '}
                <span className="text-red font-bold">no idea</span> what he was doing yet.
              </p>
            </motion.div>
          </motion.div>

          {/* SENIOR — slides in from right, slight delay */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 1.0, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <PhotoCard
              src="/photos/vit%20friends%20senior%20year.png"
              alt="VIT friends, senior year (2024)"
              width={540}
              height={400}
              label="2024 · SENIOR"
            />
            
            <motion.div
              className="mt-6 max-w-[540px]"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 1.35, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="border-t-[1.5px] border-ink"></div>
              <div className="font-mono text-[16px] uppercase tracking-[0.05em] text-red font-medium mt-3">
                WHO I LEFT AS
              </div>
              <p
                className="font-display italic font-normal text-ink text-[20px] leading-[1.4] mt-3"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                A builder. <span className="text-red font-bold italic">Three publications</span> in. Two internships shipped. Ready for the US.
              </p>
            </motion.div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
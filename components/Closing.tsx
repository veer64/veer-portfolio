'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import PhotoCard from '@/components/PhotoCard';

export default function Closing() {
  const tagbarRef = useRef(null);
  const heroRef = useRef(null);
  const matchesRef = useRef(null);
  const anthemRef = useRef(null);
  const contactRef = useRef(null);
  const ynwaRef = useRef(null);

  const tagbarInView = useInView(tagbarRef, { once: true, margin: '-80px' });
  const heroInView = useInView(heroRef, { once: true, margin: '-80px' });
  const matchesInView = useInView(matchesRef, { once: true, margin: '-80px' });
  const anthemInView = useInView(anthemRef, { once: true, margin: '-80px' });
  const contactInView = useInView(contactRef, { once: true, margin: '-80px' });
  const ynwaInView = useInView(ynwaRef, { once: true, margin: '-50px' });

  return (
    <section id="closing" className="scroll-mt-16">

      {/* TagBar */}
      <motion.div
        ref={tagbarRef}
        className="px-6 sm:px-10 lg:px-16"
        initial={{ opacity: 0 }}
        animate={tagbarInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <TagBar
          left={<span className="text-red font-medium">CLOSING</span>}
          center={<span className="text-ink">MATCH PROGRAMME</span>}
          right={<><span className="text-ink">TWO PINNACLES · </span><span className="text-ink">ONE ANTHEM</span></>}
        />
      </motion.div>

      {/* Main content */}
      <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">

        {/* HERO */}
        <div ref={heroRef} className="flex flex-col items-center text-center mb-12 lg:mb-16 max-w-[1400px] mx-auto">
          
          <motion.div
            className="flex items-center gap-4 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="w-[24px] h-[1.5px] bg-red"></div>
            <Kicker>WHY THIS IS CALLED WHAT IT IS</Kicker>
            <div className="w-[24px] h-[1.5px] bg-red"></div>
          </motion.div>

          <motion.h2
            className="font-display italic font-black text-ink text-5xl sm:text-7xl lg:text-[7rem] leading-[0.95] tracking-[-0.03em]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            Dream <span className="text-red">Seasons.</span>
          </motion.h2>

          <motion.p
            className="font-mono text-[15px] uppercase tracking-widest text-ink/60 font-medium mt-8"
            initial={{ opacity: 0, y: 16 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            THE PORTFOLIO IS NAMED AFTER THEM
          </motion.p>
        </div>

        {/* TWO MATCH CARDS */}
        <div ref={matchesRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 lg:mb-16 max-w-[1400px] mx-auto">

          {/* MATCH 1 — Cavaliers vs Warriors */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={matchesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="flex justify-between items-baseline mb-5 pb-3 border-b border-dashed border-ink/30">
              <div className="font-mono text-[13px] uppercase tracking-widest text-red font-bold">
                NBA FINALS · GAME 7
              </div>
              <div className="font-mono text-[13px] uppercase tracking-widest text-ink/70 font-medium">
                JUNE 19, 2016
              </div>
            </div>

            <PhotoCard
              src="/photos/LeBron%20block.png"
              alt="LeBron James, the block — Game 7, NBA Finals 2016"
              width={680}
              height={460}
            />

            <div className="mt-6 flex justify-between items-baseline pb-2 border-b border-dashed border-ink/30">
              <span
                className="font-display italic font-black text-red text-xl lg:text-2xl tracking-tight"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                CAVALIERS
              </span>
              <span
                className="font-display italic font-black text-ink text-xl lg:text-2xl tracking-tight"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                93 - 89
              </span>
              <span
                className="font-display italic font-black text-ink text-xl lg:text-2xl tracking-tight"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                WARRIORS
              </span>
            </div>

            <p
              className="font-display italic font-normal text-ink text-lg lg:text-xl leading-[1.55] mt-5"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              <span className="font-bold not-italic">Down 3–1 in the series.</span> Iguodala to Curry, back to Iguodala, up for the layup... <span className="text-red font-bold">OH! Blocked by James!</span>
            </p>
          </motion.div>

          {/* MATCH 2 — Liverpool vs Tottenham */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={matchesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            <div className="flex justify-between items-baseline mb-5 pb-3 border-b border-dashed border-ink/30">
              <div className="font-mono text-[13px] uppercase tracking-widest text-red font-bold">
                UEFA CHAMPIONS LEAGUE FINAL
              </div>
              <div className="font-mono text-[13px] uppercase tracking-widest text-ink/70 font-medium">
                JUNE 01, 2019
              </div>
            </div>

            <PhotoCard
              src="/photos/Liverpool.png"
              alt="Liverpool team photo — UCL Final 2019"
              width={680}
              height={460}
            />

            <div className="mt-6 flex justify-between items-baseline pb-2 border-b border-dashed border-ink/30">
              <span
                className="font-display italic font-black text-red text-xl lg:text-2xl tracking-tight"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                LIVERPOOL
              </span>
              <span
                className="font-display italic font-black text-ink text-xl lg:text-2xl tracking-tight"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                2 - 0
              </span>
              <span
                className="font-display italic font-black text-ink text-xl lg:text-2xl tracking-tight"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                TOTTENHAM
              </span>
            </div>

            <p
              className="font-display italic font-normal text-ink text-lg lg:text-xl leading-[1.55] mt-5"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              Two weeks after coming back from <span className="font-bold not-italic">3–0 down to Barcelona in the semi final.</span> <span className="text-red font-bold">Corner taken quickly... Origi!</span>
            </p>
          </motion.div>

        </div>

        {/* THE ANTHEM */}
        <motion.div
          ref={anthemRef}
          className="bg-ink text-cream shadow-[8px_8px_0_#C8102E] border-[1.5px] border-ink py-10 lg:py-14 px-8 mb-12 lg:mb-16 text-center max-w-[1400px] mx-auto"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={anthemInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.98 }}
          transition={{ duration: 0.9 }}
        >
          <div className="font-mono text-[14px] uppercase tracking-widest text-red font-bold mb-5">
            THE ANTHEM
          </div>
          <h3
            className="font-display italic font-black text-cream text-3xl sm:text-5xl lg:text-[3.5rem] leading-tight tracking-[-0.01em]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
          >
            You&rsquo;ll Never <span className="text-red">Walk Alone.</span>
          </h3>
          <p
            className="font-display italic font-normal text-cream/70 text-lg lg:text-xl mt-5 max-w-[760px] mx-auto"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
          >
            Sung at Anfield before every match · the line that holds the whole thing together
          </p>
        </motion.div>

        {/* GET IN TOUCH */}
        <div ref={contactRef} className="max-w-[1400px] mx-auto">
          <motion.div
            className="mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={contactInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <Kicker>GET IN TOUCH</Kicker>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 border-t-[1.5px] border-ink pt-10"
            initial={{ opacity: 0 }}
            animate={contactInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={contactInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="font-mono text-[14px] uppercase tracking-widest text-red font-bold mb-4">
                EMAIL
              </div>
              
            <a    href="mailto:veersanghavi8@gmail.com"
                className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-tight tracking-[-0.005em] hover:text-red transition-colors break-all"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                veersanghavi8@gmail.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={contactInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.6, delay: 0.52 }}
            >
              <div className="font-mono text-[14px] uppercase tracking-widest text-red font-bold mb-4">
                LINKEDIN
              </div>
              
            <a    href="https://linkedin.com/in/veer-sanghavi"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-tight tracking-[-0.005em] hover:text-red transition-colors"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                /veer-sanghavi
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={contactInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.6, delay: 0.64 }}
            >
              <div className="font-mono text-[14px] uppercase tracking-widest text-red font-bold mb-4">
                GITHUB
              </div>
              
            <a    href="https://github.com/veer64"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-tight tracking-[-0.005em] hover:text-red transition-colors"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                /veer64
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={contactInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.6, delay: 0.76 }}
            >
              <div className="font-mono text-[14px] uppercase tracking-widest text-red font-bold mb-4">
                PHONE
              </div>
              
            <a    href="tel:+16028209860"
                className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-tight tracking-[-0.005em] hover:text-red transition-colors"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                +1 · 602 · 820 · 9860
              </a>
            </motion.div>

          </motion.div>

          <motion.div
            ref={ynwaRef}
            className="flex justify-end mt-12 lg:mt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={ynwaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div
              className="font-display italic font-black text-red text-3xl lg:text-4xl tracking-tight"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              YNWA
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
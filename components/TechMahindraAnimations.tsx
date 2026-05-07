'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

/* ============================================================
   ScannerFace — Hover-reveal "REAL or SYNTHETIC" interactive card
   The hero "Which one is real?" interaction.
   ============================================================ */

interface ScannerFaceProps {
  src: string;
  alt: string;
  label: string;        // "A" or "B"
  isReal: boolean;
  delay?: number;
}

export function ScannerFace({ src, alt, label, isReal, delay = 0 }: ScannerFaceProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      className="relative w-[230px] h-[290px] md:w-[290px] md:h-[365px] shadow-[8px_8px_0_#C8102E] border border-ink bg-ink cursor-crosshair group overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700"
        sizes="(max-width: 768px) 230px, 290px"
      />

      {/* Label tab (A or B) */}
      <div className="absolute top-0 left-0 bg-red w-8 h-8 md:w-10 md:h-10 flex items-center justify-center border-r border-b border-ink z-10">
        <span
          className="font-display italic font-black text-cream text-lg md:text-xl"
          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
        >
          {label}
        </span>
      </div>

      {/* Continuous scanner line (loops when not hovered) */}
      <motion.div
        className="absolute top-0 left-0 w-full h-[2px] bg-red opacity-70 z-20"
        style={{ boxShadow: '0 0 8px 2px rgba(200,16,46,0.6)' }}
        animate={{
          y: isHovered ? (isReal ? '100%' : '0%') : ['0%', '98%', '0%'],
        }}
        transition={{
          y: isHovered
            ? { duration: 0.3 }
            : { duration: 3, repeat: Infinity, ease: 'linear' },
        }}
      />

      {/* Scanner gradient overlay */}
      <motion.div
        className="absolute top-0 left-0 w-full bg-gradient-to-b from-transparent to-red/20 z-10 mix-blend-color-burn"
        animate={{
          height: isHovered ? '0%' : ['0%', '100%', '0%'],
        }}
        transition={{
          height: isHovered
            ? { duration: 0.3 }
            : { duration: 3, repeat: Infinity, ease: 'linear' },
        }}
      />

      {/* Hover reveal: REAL or SYNTHETIC verdict */}
      <motion.div
        className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-ink/70 backdrop-blur-sm p-4 text-center border-2 border-transparent group-hover:border-red transition-colors duration-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute top-2 right-2 flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-cream/50 animate-pulse" />
          <div className="w-1.5 h-1.5 rounded-full bg-cream/50 animate-pulse delay-75" />
          <div className="w-1.5 h-1.5 rounded-full bg-cream/50 animate-pulse delay-150" />
        </div>

        <div
          className={`font-mono font-extrabold tracking-widest uppercase text-sm ${
            isReal ? 'text-emerald-400' : 'text-red'
          }`}
        >
          {isReal ? 'REAL' : 'FAKE'}
        </div>
      </motion.div>

      {/* Question mark when idle */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
        animate={{ opacity: isHovered ? 0 : 1 }}
      >
        <span
          className="font-display italic font-black text-cream text-3xl"
          style={{
            fontVariationSettings: '"opsz" 72, "SOFT" 0',
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))',
          }}
        >
          ?
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================
   ScrollFadeIn — Reusable wrapper for scroll-triggered fade
   ============================================================ */

interface ScrollFadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function ScrollFadeIn({ children, className = '', delay = 0, yOffset = 20 }: ScrollFadeInProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{ duration: 0.8, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================
   FlickerNumber — 99.91% with sensor-style flicker on scroll
   ============================================================ */

export function FlickerNumber() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [display, setDisplay] = useState('--.--');

  useEffect(() => {
    if (!isInView) return;

    let ticks = 0;
    const maxTicks = 25;
    const interval = setInterval(() => {
      ticks++;
      if (ticks < maxTicks) {
        // Flicker random numbers
        const random = (Math.random() * 100).toFixed(2);
        setDisplay(random);
      } else {
        // Settle on final value
        setDisplay('90.00');
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <div ref={containerRef} className="font-display italic font-black text-cream text-6xl lg:text-7xl leading-none tracking-tight" style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}>
      {display}<span className="text-red text-4xl lg:text-5xl">%</span>
    </div>
  );
}

/* ============================================================
   PipelineDemo — Auto-cycling 5-stage interactive pipeline
   The big interactive moment of Tech Mahindra Part II
   ============================================================ */

const PIPELINE_STAGES = [
  { id: '01', name: 'INPUT', desc: 'Face image.' },
  { id: '02', name: 'INVERT', desc: 'Push it through the generator backwards.' },
  { id: '03', name: 'REGEN', desc: 'Reconstruct from the latent vector.' },
  { id: '04', name: 'MEASURE', desc: 'Compare the original to the reconstruction.' },
  { id: '05', name: 'CLASSIFY', desc: 'Real or fake?' },
];

export function PipelineDemo() {
  const [step, setStep] = useState(0);
  const [sampleType, setSampleType] = useState<'real' | 'fake'>('real');
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-cycle through stages
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setStep((s) => {
        if (s === 4) {
          setSampleType((prev) => (prev === 'real' ? 'fake' : 'real'));
          return 0;
        }
        return s + 1;
      });
    }, 2500);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const isReal = sampleType === 'real';
  const inputSrc = isReal ? '/photos/tm-pipe-real-input.png' : '/photos/tm-pipe-ai-input.png';
  const regenSrc = isReal ? '/photos/tm-pipe-real-regen.png' : '/photos/tm-pipe-ai-regen.png';
  const distance = isReal ? '0.547' : '0.218';

  return (
    <div className="flex flex-col lg:flex-row border-[1.5px] border-ink bg-cream">
      
      {/* LEFT — Stages menu */}
      <div className="w-full lg:w-[40%] flex flex-col border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-ink">
        {PIPELINE_STAGES.map((stage, idx) => (
          <div
            key={stage.id}
            onMouseEnter={() => {
              setStep(idx);
              setIsAutoPlaying(false);
            }}
            onMouseLeave={() => setIsAutoPlaying(true)}
            className={`p-6 lg:p-8 border-b-[1.5px] border-ink last:border-b-0 cursor-pointer transition-all duration-300 relative overflow-hidden ${
              step === idx ? 'bg-ink text-cream' : 'bg-cream text-ink hover:bg-ink/5'
            }`}
          >
            <div className="relative z-10 flex gap-6 items-start">
              <div className="font-mono text-[10px] pt-3 text-red">
                {stage.id}
              </div>
              <div>
                <div
                  className="font-display font-black italic text-2xl lg:text-3xl uppercase leading-none"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                >
                  {stage.name}
                </div>
                <AnimatePresence>
                  {step === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 font-mono text-[12px] text-cream/80 uppercase tracking-wide">
                        {stage.desc}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Auto-play progress bar */}
            {step === idx && isAutoPlaying && (
              <motion.div
                key={`progress-${idx}-${sampleType}`}
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.5, ease: 'linear' }}
                className="absolute bottom-0 left-0 h-1 bg-red z-20"
              />
            )}
          </div>
        ))}
      </div>

      {/* RIGHT — Visual stage */}
      <div className="w-full lg:w-[60%] p-8 lg:p-16 flex flex-col items-center justify-center bg-beige relative">
        
        {/* Sample toggle */}
        <div className="flex w-full max-w-[500px] mb-8 font-mono text-[10px] uppercase font-bold tracking-widest">
          <button
            onClick={() => {
              setSampleType('real');
              setStep(0);
              setIsAutoPlaying(true);
            }}
            className={`flex-1 py-3 border-y-[1.5px] border-l-[1.5px] border-ink transition-colors text-center ${
              sampleType === 'real' ? 'bg-ink text-cream' : 'bg-cream text-ink hover:bg-ink/10'
            }`}
          >
            TEST A (REAL)
          </button>
          <button
            onClick={() => {
              setSampleType('fake');
              setStep(0);
              setIsAutoPlaying(true);
            }}
            className={`flex-1 py-3 border-[1.5px] border-ink transition-colors text-center ${
              sampleType === 'fake' ? 'bg-ink text-cream' : 'bg-cream text-ink hover:bg-ink/10'
            }`}
          >
            TEST B (FAKE)
          </button>
        </div>

        {/* The visual stage */}
        <div className="relative w-full aspect-square max-w-[500px] overflow-hidden border-[1.5px] border-ink shadow-[12px_12px_0_#1A1410] bg-ink">

          {/* Base image (visible in steps 0-1, fades out in 2+) */}
          <img
            src={inputSrc}
            alt="Face input"
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              step >= 2 ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
            }`}
          />

          {/* Step 1 (INVERT): grid + scanning bar */}
          {step === 1 && (
            <div className="absolute inset-0 z-10 mix-blend-color-burn"
              style={{
                backgroundImage: 'linear-gradient(rgba(200,16,46,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(200,16,46,0.5) 1px, transparent 1px)',
                backgroundSize: '30px 30px'
              }}
            >
              <motion.div
                initial={{ y: '-100%' }}
                animate={{ y: '200%' }}
                transition={{ duration: 2.5, ease: 'linear' }}
                className="w-full h-2 bg-red"
                style={{ boxShadow: '0 0 20px 4px #C8102E' }}
              />
            </div>
          )}

          {/* Step 2 (REGEN): show regen image with effects */}
          {step >= 2 && step !== 3 && (
            <img
              src={regenSrc}
              alt="Regenerated face"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                isReal ? '' : 'opacity-100'
              } ${step === 3 ? 'opacity-0' : 'opacity-100'}`}
            />
          )}

          {/* Step 3 (MEASURE): split half-face comparison */}
          {step === 3 && (
            <div className="absolute inset-0 flex z-20 bg-ink">
              {/* Left half: original input */}
              <div className="w-1/2 h-full overflow-hidden border-r-[1.5px] border-red relative">
                <img
                  src={inputSrc}
                  alt="Original"
                  className="absolute left-0 top-0 h-full object-cover grayscale-[0.3]"
                  style={{ width: '200%', maxWidth: 'none' }}
                />
                <div className="absolute top-4 left-4 bg-ink text-cream font-mono text-[10px] px-3 py-1.5 uppercase font-bold tracking-widest">
                  ORIGINAL
                </div>
              </div>
              {/* Right half: regenerated */}
              <div className="w-1/2 h-full overflow-hidden border-l-[1.5px] border-red relative">
                <img
                  src={regenSrc}
                  alt="Regenerated"
                  className="absolute right-0 top-0 h-full object-cover grayscale-[0.3]"
                  style={{ width: '200%', maxWidth: 'none' }}
                />
                <div className="absolute top-4 right-4 bg-ink text-cream font-mono text-[10px] px-3 py-1.5 uppercase font-bold tracking-widest">
                  REGEN
                </div>
              </div>
              {/* Distance badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red text-cream font-mono text-[14px] font-bold px-6 py-3 border-[1.5px] border-ink shadow-[6px_6px_0_#1A1410] whitespace-nowrap z-30"
              >
                DIST: {distance}
              </motion.div>
            </div>
          )}

          {/* Step 4 (CLASSIFY): subtle editorial verdict */}
          {step === 4 && (
            <div className="absolute inset-0 bg-ink/70 z-30 flex items-center justify-center backdrop-blur-[2px]">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="flex flex-col items-center"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest text-cream/60 mb-3">
                  Verdict
                </div>
                <div
                  className={`font-display italic font-black text-3xl lg:text-4xl px-8 py-3 border border-cream/20 ${
                    isReal ? 'text-cream bg-ink' : 'text-red bg-ink'
                  }`}
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  {isReal ? 'REAL' : 'FAKE'}
                </div>
              </motion.div>
            </div>
          )}

        </div>

       {/* Bottom metadata */}
        <div className="w-full max-w-[600px] mt-10 flex justify-between items-center font-mono text-[12px] tracking-widest uppercase gap-4">
          <div className="text-ink font-light max-w-[60%] leading-tight">
            Dataset · <span className="font-medium">5,000 StyleGAN2 faces + 5,000 CineFace10 celebrity photos</span>
          </div>
          <div
            className="font-display italic font-black text-[18px] lowercase tracking-normal text-ink text-right max-w-[200px] ml-auto"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
          >
            The generator gives itself away.
          </div>
        </div>
      </div>
    </div>
  );
}
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, FileText } from 'lucide-react';

/* ============================================================
   ModalityCard — Text-Only vs Vision-Only comparison card
   ============================================================ */

interface ModalityCardProps {
  title: string;
  subtitle: string;
  icon: 'text' | 'vision';
  problem: string;
  description: string;
  /** Accent color theme: 'ink' (default) or 'red' */
  accent?: 'ink' | 'red';
}

export function ModalityCard({
  title,
  subtitle,
  icon,
  problem,
  description,
  accent = 'ink',
}: ModalityCardProps) {
  const borderColor = accent === 'red' ? 'border-red' : 'border-ink';
  const iconColor = accent === 'red' ? 'text-red' : 'text-ink';
  const IconEl = icon === 'vision' ? Eye : FileText;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`border-[1.5px] ${borderColor} bg-cream p-6 lg:p-8 flex flex-col items-center text-center`}
    >
      {/* Icon circle */}
      <div className={`w-16 h-16 rounded-full border-[1.5px] border-ink flex items-center justify-center mb-6 bg-beige ${iconColor}`}>
        <IconEl size={26} />
      </div>

      {/* Title */}
      <h3
        className="font-display italic font-bold text-ink text-xl lg:text-[1.375rem] leading-tight"
        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
      >
        {title}
      </h3>

      {/* Subtitle */}
      <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-soft-ink font-medium mt-2">
        {subtitle}
      </p>

      {/* Dashed divider */}
      <div className="w-full border-t border-dashed border-ink/30 my-5" aria-hidden="true" />

      {/* Problem label */}
      <div className="font-mono text-[11px] uppercase tracking-[0.04em] text-red font-bold mb-3">
        {problem}
      </div>

      {/* Description */}
      <p
        className="font-display italic font-normal text-ink text-sm lg:text-base leading-[1.45]"
        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
      >
        {description}
      </p>
    </motion.div>
  );
}

/* ============================================================
   DualEncoderAnimation — Animated pipeline: PDF → encoders → fusion
   ============================================================ */

export function DualEncoderAnimation() {
  return (
    <div className="border-[1.5px] border-ink bg-cream w-full py-12 px-4 md:px-8 relative shadow-[8px_8px_0_#1A1410] overflow-hidden">
      {/* Faint grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(26,20,16,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(26,20,16,0.06) 1px, transparent 1px)',
          backgroundSize: '15px 15px',
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row w-full items-center justify-between md:justify-center gap-8 md:gap-4 lg:gap-8">
        {/* Step 1: Input PDF with scanning bar */}
        <div className="flex flex-col items-center">
          <div className="w-14 h-20 border-2 border-ink bg-cream flex flex-col items-center justify-center mb-3 relative overflow-hidden">
            <FileText size={24} className="text-ink mb-1" />
            <motion.div
              className="absolute left-0 w-full h-1 bg-red/60"
              style={{ boxShadow: '0 0 8px 2px rgba(200,16,46,0.4)' }}
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 2.5, ease: 'linear', repeat: Infinity }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase font-bold text-ink tracking-widest">
            Input PDF
          </span>
        </div>

        {/* Diverging arrows (desktop) */}
        <div className="hidden md:flex flex-col gap-14 text-red/50">
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowRight className="w-5 h-5 -rotate-45" />
          </motion.div>
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
          >
            <ArrowRight className="w-5 h-5 rotate-45" />
          </motion.div>
        </div>

        {/* Step 2: Parallel encoders */}
        <div className="flex flex-row md:flex-col gap-4 md:gap-8 w-full md:w-auto px-4 md:px-0">
          <div className="flex-1 border-[1.5px] border-ink bg-ink text-cream p-4 relative flex flex-col justify-center min-h-[80px]">
            <div className="absolute -left-2 -top-2 bg-red text-cream text-[9px] font-bold px-2 py-0.5 tracking-widest">
              VISION
            </div>
            <div className="font-mono text-sm text-center font-bold">ColQwen</div>
          </div>
          <div className="flex-1 border-[1.5px] border-ink bg-cream text-ink p-4 relative flex flex-col justify-center min-h-[80px]">
            <div className="absolute -left-2 -top-2 bg-red text-cream text-[9px] font-bold px-2 py-0.5 tracking-widest">
              TEXT
            </div>
            <div className="font-mono text-sm text-center font-bold">Titan V2</div>
          </div>
        </div>

        {/* Encoders → scores arrows */}
        <div className="hidden md:flex flex-col gap-14 text-ink/30">
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
          >
            <ArrowRight className="w-5 h-5" />
          </motion.div>
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
          >
            <ArrowRight className="w-5 h-5" />
          </motion.div>
        </div>

        {/* Step 3: Scores */}
        <div className="flex flex-row md:flex-col gap-4 md:gap-8 w-full md:w-auto px-4 md:px-0">
          <div className="flex-1 border-2 border-dashed border-ink/50 bg-beige py-3 px-6 text-center flex flex-col justify-center min-h-[80px]">
            <div className="font-mono text-[10px] font-bold mb-1 text-soft-ink">sim_vis</div>
            <div
              className="font-display italic text-xl font-bold text-red"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              0.89
            </div>
          </div>
          <div className="flex-1 border-2 border-dashed border-ink/50 bg-beige py-3 px-6 text-center flex flex-col justify-center min-h-[80px]">
            <div className="font-mono text-[10px] font-bold mb-1 text-soft-ink">sim_txt</div>
            <div
              className="font-display italic text-xl font-bold text-ink"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              0.75
            </div>
          </div>
        </div>

        {/* Scores → fusion arrows */}
        <div className="hidden md:flex flex-col gap-12 text-red">
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.8 }}
          >
            <ArrowRight className="w-5 h-5 rotate-45" />
          </motion.div>
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 1.0 }}
          >
            <ArrowRight className="w-5 h-5 -rotate-45" />
          </motion.div>
        </div>

        {/* Step 4: Fusion (alpha node + final score) */}
        <div className="flex flex-col items-center relative mt-4 md:mt-0">
          {/* Pulsing alpha node */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              boxShadow: [
                '0 0 0 rgba(200,16,46,0)',
                '0 0 20px rgba(200,16,46,0.4)',
                '0 0 0 rgba(200,16,46,0)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-14 h-14 rounded-full border-[2.5px] border-red bg-cream flex items-center justify-center z-10 -mb-6 md:-mb-0 md:absolute md:-left-5 md:top-1/2 md:-translate-y-1/2 md:-translate-x-full"
          >
            <span
              className="font-display italic font-black text-2xl text-red"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              α
            </span>
          </motion.div>

          {/* Final Score box */}
          <div className="border-[1.5px] border-ink bg-ink text-cream px-8 py-5 text-center shadow-[6px_6px_0_#C8102E] relative z-0 md:ml-12">
            <div className="font-mono text-[10px] uppercase tracking-widest font-bold text-red mb-2">
              Final Score
            </div>
            <div
              className="font-display italic text-3xl font-bold"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              0.86
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   DynamicCutoffAnimation — Animated bars with gate cutoff
   ============================================================ */

export function DynamicCutoffAnimation() {
  const [isCut, setIsCut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsCut((prev) => !prev);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const items = [
    { id: 1, score: '0.95', name: 'policy_p.47', drop: false },
    { id: 2, score: '0.91', name: 'endorse_p.12', drop: false },
    { id: 3, score: '0.88', name: 'form_p.09', drop: false },
    { id: 4, score: '0.45', name: 'noise_p.01', drop: true },
    { id: 5, score: '0.40', name: 'noise_p.02', drop: true },
  ];

  return (
    <div className="w-full bg-beige p-6 border-[1.5px] border-ink h-[280px] flex flex-col justify-end relative overflow-hidden">
      {/* Cutoff line */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: isCut ? 1 : 0, scaleX: isCut ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute top-[160px] left-0 w-full border-t-2 border-dashed border-red z-20 flex items-center"
      >
        <div className="bg-red text-cream text-[9px] font-mono font-bold px-2 py-0.5 uppercase tracking-widest ml-4 -mt-3">
          Score Drop Gate
        </div>
      </motion.div>

      {/* Bars */}
      <div className="space-y-2 relative z-10 w-full max-w-[240px] mx-auto">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ y: 0, opacity: 1, rotate: 0 }}
            animate={
              isCut && item.drop
                ? { y: 60, opacity: 0, rotate: index % 2 === 0 ? 5 : -5 }
                : { y: 0, opacity: 1, rotate: 0 }
            }
            transition={{ duration: 0.6, type: 'spring' }}
            className={`flex items-center justify-between p-2 border-[1.5px] border-ink bg-cream ${
              item.drop ? 'border-dashed text-ink/50' : 'shadow-[4px_4px_0_#C8102E]'
            }`}
          >
            <span className="font-mono font-bold text-xs text-ink">{item.name}</span>
            <span className={`font-mono text-xs ${item.drop ? 'text-ink/50' : 'text-red font-bold'}`}>
              {item.score}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   OverlapVennAnimation — Two circles + pulsing 15% overlap pill
   ============================================================ */

export function OverlapVennAnimation() {
  return (
    <div className="w-full h-[220px] flex items-center justify-center relative mt-4">
      {/* Circles */}
      <div className="absolute flex w-full max-w-[280px] justify-between items-center z-0">
        <div className="w-40 h-40 rounded-full border-2 border-cream/30 bg-ink/50 relative">
          <span className="absolute top-4 left-1/4 font-mono text-xs font-bold text-cream tracking-widest bg-ink px-1">
            ColQwen
          </span>
        </div>
        <div className="w-40 h-40 rounded-full border-2 border-red bg-transparent relative -ml-16">
          <span className="absolute bottom-4 right-1/4 font-mono text-xs font-bold text-red tracking-widest bg-ink px-1">
            Titan V2
          </span>
        </div>
      </div>

      {/* Pulsing 15% overlap pill */}
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        className="z-20 bg-red border-[1.5px] border-cream px-5 py-3 shadow-[6px_6px_0_rgba(250,246,237,0.1)] flex flex-col items-center justify-center"
      >
        <div
          className="font-display italic font-black text-3xl text-cream leading-none mb-1"
          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
        >
          15%
        </div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-cream font-bold">
          Overlap
        </div>
      </motion.div>
    </div>
  );
}
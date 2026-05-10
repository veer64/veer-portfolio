'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface SectionBreakProps {
  /** Label shown between the rules, e.g. "READER'S CUT" */
  label: string;
}

export default function SectionBreak({ label }: SectionBreakProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className="w-full px-6 sm:px-10 lg:px-16 py-10 lg:py-14">
      <div
        className="relative flex items-center justify-center gap-4"
        aria-hidden="true"
      >
        {/* Top rule — draws outward from center */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[3px] bg-ink origin-center"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        />

        {/* Bottom rule — draws outward from center, slightly delayed */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-ink origin-center"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
        />

        {/* Center label — fades up after rules finish drawing */}
        <motion.div
          className="py-6 flex items-center gap-4"
          initial={{ opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="text-red text-xl leading-none">§</span>
          <span className="font-mono text-[0.85rem] uppercase tracking-[0.3em] text-ink font-bold whitespace-nowrap">
            {label}
          </span>
          <span className="text-red text-xl leading-none">§</span>
        </motion.div>
      </div>
    </div>
  );
}
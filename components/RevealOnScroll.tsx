'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;        // seconds
  duration?: number;     // seconds
  y?: number;            // pixels of upward travel
  once?: boolean;        // only fire once (default true)
  className?: string;
}

export default function RevealOnScroll({
  children,
  delay = 0,
  duration = 0.8,
  y = 24,
  once = true,
  className = '',
}: RevealOnScrollProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration,
        delay,
        ease: [0.4, 0, 0.2, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
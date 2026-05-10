'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  end: number;
  duration?: number;       // seconds
  prefix?: string;
  suffix?: string;
  pad?: number;            // pad with leading zeros, e.g. pad=2 → "03"
  className?: string;
  style?: React.CSSProperties;
}

export default function CountUp({
  end,
  duration = 1.5,
  prefix = '',
  suffix = '',
  pad = 0,
  className = '',
  style,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [display, setDisplay] = useState(pad ? '0'.padStart(pad, '0') : '0');

  useEffect(() => {
    if (!isInView) return;

    const motionValue = { current: 0 };
    const controls = animate(0, end, {
      duration,
      ease: [0.4, 0, 0.2, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        const padded = pad ? String(rounded).padStart(pad, '0') : String(rounded);
        setDisplay(padded);
      },
    });

    return () => controls.stop();
  }, [isInView, end, duration, pad]);

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}{display}{suffix}
    </span>
  );
}
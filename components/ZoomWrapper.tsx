'use client';
import { useEffect, useRef } from 'react';

export default function ZoomWrapper({ children }: { children: React.ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const SCALE = 0.67;

  useEffect(() => {
    if (!outerRef.current || !innerRef.current) return;
    const inner = innerRef.current;
    const outer = outerRef.current;

    const sync = () => {
      outer.style.height = `${inner.offsetHeight * SCALE}px`;
    };

    const ro = new ResizeObserver(sync);
    ro.observe(inner);
    sync();

    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outerRef} className="zoom-outer">
      <div ref={innerRef} className="zoom-wrapper">
        {children}
      </div>
    </div>
  );
}
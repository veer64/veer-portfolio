'use client';

import Image from 'next/image';
import { motion, useAnimationControls, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useId, useRef, useState } from 'react';
import Kicker from '@/components/Kicker';

const EASE_FADE = [0.4, 0, 0.2, 1] as const;
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const OPSZ_144 = { fontVariationSettings: '"opsz" 144, "SOFT" 0' };
const OPSZ_72 = { fontVariationSettings: '"opsz" 72, "SOFT" 0' };

// One object per card. Swapping a photo is a one-line change here.
const CARDS = [
  {
    src: '/photos/fpl-duel.jpg',
    alt: 'Two footballers in red and sky blue track a high ball under falling rain.',
    label: 'THE DUEL',
    no: '01',
    objectPosition: '50% 50%',
    stat: '+362',
    copy: 'points a season over the average manager, across three backtested seasons.',
    rotate: -2.5,
  },
  {
    src: '/photos/fpl-heard-that.jpg',
    alt: 'A figure in a long dark coat stands on the pitch, one hand cupped to an ear, facing the stands.',
    label: 'HEARD THAT?',
    no: '02',
    objectPosition: '50% 100%',
    stat: '0 of 9',
    copy: 'planted instructions obeyed. It listens to you, not to text hidden in the news.',
    rotate: 1.5,
  },
  {
    src: '/photos/fpl-crown.jpg',
    alt: "A smiling player in a red kit, a winner's medal round the neck, is crowned with a golden crown as teammates and staff cheer.",
    label: 'THE CROWN',
    no: '03',
    objectPosition: '65% 50%',
    stat: 'Top 2.12%',
    copy: 'of FPL managers in the 2025-26 backtest.',
    rotate: -1.5,
  },
];

type Card = (typeof CARDS)[number];

// Fixed rotations of the stack the cards are dealt from.
const STACK_ROTATIONS = [-9, 6, -3];

function AlbumCard({
  card,
  index,
  dealt,
  reduce,
}: {
  card: Card;
  index: number;
  dealt: boolean;
  reduce: boolean;
}) {
  const uid = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLSpanElement>(null);
  const statRef = useRef<HTMLSpanElement>(null);
  const hasDealt = useRef(false);
  const controls = useAnimationControls();
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Deal-in: start stacked at the grid's centre, then fly out to this card's place.
  useEffect(() => {
    if (reduce || !dealt || hasDealt.current) return;
    const el = wrapperRef.current;
    const grid = el?.offsetParent as HTMLElement | null;
    if (!el || !grid) return;
    hasDealt.current = true;
    controls.set({
      x: grid.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2),
      y: grid.clientHeight / 2 - (el.offsetTop + el.offsetHeight / 2),
      rotate: STACK_ROTATIONS[index],
      opacity: 0,
    });
    controls.start({
      x: 0,
      y: 0,
      rotate: card.rotate,
      opacity: 1,
      transition: { duration: 0.8, delay: index * 0.15, ease: EASE_OUT },
    });
  }, [dealt, reduce, controls, card.rotate, index]);

  // The stat stays on one line: a stat too long for the card (e.g. "13/30 → 26/30") shrinks just enough to fit.
  useEffect(() => {
    const back = backRef.current;
    const stat = statRef.current;
    if (!back || !stat) return;
    let cancelled = false;
    const fit = () => {
      if (cancelled) return;
      stat.style.fontSize = '';
      const over = stat.scrollWidth / stat.clientWidth;
      if (over > 1) stat.style.fontSize = `${parseFloat(getComputedStyle(stat).fontSize) / over - 0.5}px`;
    };
    const observer = new ResizeObserver(fit);
    observer.observe(back);
    document.fonts.ready.then(fit);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  const lifted = hovered && !reduce;
  const photoId = `${uid}-photo`;
  const backId = `${uid}-back`;

  return (
    <motion.div
      ref={wrapperRef}
      className="w-full max-w-[340px] mx-auto sm:max-w-none"
      initial={{ opacity: 0, rotate: STACK_ROTATIONS[index] }}
      // Reduced motion: no deal-in, the card is simply at rest from the first frame.
      animate={reduce ? { x: 0, y: 0, rotate: card.rotate, opacity: 1, transition: { duration: 0 } } : controls}
      // Hover is tracked on this wrapper, which does not move, so the lift cannot flicker at the card's edge.
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        setHovered(true);
        setFlipped(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        setHovered(false);
        setFlipped(false);
      }}
    >
      <motion.button
        type="button"
        aria-pressed={flipped}
        aria-label={`Flip card: ${card.label}`}
        aria-describedby={`${photoId} ${backId}`}
        onClick={() => setFlipped((f) => !f)}
        className="group relative block w-full aspect-[2/3] perspective-[1200px] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-red focus-visible:outline-offset-4"
        initial={false}
        animate={{ rotate: lifted ? -card.rotate : 0, y: lifted ? -6 : 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
      >
        <motion.span
          className="absolute inset-0 block transform-3d"
          initial={false}
          animate={{ rotateY: flipped && !reduce ? 180 : 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          {/* FRONT */}
          <span className="absolute inset-0 block overflow-hidden border-[1.5px] border-ink bg-ink shadow-[12px_12px_0_#C8102E] backface-hidden transition-opacity duration-300 motion-reduce:group-aria-pressed:opacity-0">
            <Image
              id={photoId}
              src={card.src}
              alt={card.alt}
              fill
              sizes="240px"
              className="object-cover transition-[filter] duration-[400ms] md:grayscale md:contrast-110 md:group-hover:grayscale-0 md:group-hover:contrast-100 md:group-focus-visible:grayscale-0 md:group-focus-visible:contrast-100 md:group-aria-pressed:grayscale-0 md:group-aria-pressed:contrast-100"
              style={{ objectPosition: card.objectPosition }}
            />
            <span className="absolute top-[20px] left-[16px] bg-red px-3 py-[6px]">
              <span className="font-mono text-[9px] uppercase tracking-[0.09em] text-cream font-extrabold">
                {card.label}
              </span>
            </span>
            <span className="absolute top-[20px] right-[16px] bg-ink px-3 py-[6px]">
              <span className="font-mono text-[9px] uppercase tracking-[0.09em] text-cream font-bold">
                NO. {card.no}
              </span>
            </span>
          </span>

          {/* BACK — turned 180° so it reads the right way round once the card flips */}
          <span
            ref={backRef}
            id={backId}
            className="absolute inset-0 flex flex-col p-6 lg:p-7 bg-ink text-cream border-[1.5px] border-ink shadow-[12px_12px_0_#C8102E] backface-hidden rotate-y-180 transition-opacity duration-300 motion-reduce:rotate-y-0 motion-reduce:opacity-0 motion-reduce:group-aria-pressed:opacity-100"
          >
            <span className="block font-mono text-[11px] uppercase tracking-[0.09em] text-[#F1556E] font-extrabold">
              {card.label}
            </span>
            {/* Stat and copy, centred in the space between the label and the footer */}
            <span className="flex-1 min-h-0 flex flex-col justify-center py-4">
              <span
                ref={statRef}
                className="block whitespace-nowrap font-display italic font-black text-red text-[4rem] sm:text-[3rem] md:text-[4rem] leading-[1] tracking-[-0.02em]"
                style={OPSZ_144}
              >
                {card.stat}
              </span>
              <span
                className="block mt-4 font-display italic font-normal text-cream/85 text-lg sm:text-base md:text-lg leading-[1.45]"
                style={OPSZ_72}
              >
                {card.copy}
              </span>
            </span>
            <span className="block">
              <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-cream/70 font-medium">
                FPL COPILOT · NO. {card.no}
              </span>
              <span aria-hidden="true" className="block mt-3 border-t border-dashed border-cream/30" />
            </span>
          </span>
        </motion.span>
      </motion.button>
    </motion.div>
  );
}

export default function CoverStoryAlbum() {
  const reduce = useReducedMotion() ?? false;

  const headRef = useRef(null);
  const gridRef = useRef(null);

  const headInView = useInView(headRef, { once: true, margin: '-80px' });
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' });

  return (
    <div>
      {/* HEADER */}
      <div ref={headRef} className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={headInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.7, ease: EASE_FADE }}
        >
          <Kicker align="center">THE STICKER ALBUM</Kicker>
        </motion.div>
        <motion.h3
          className="mt-6 font-display italic font-black text-ink text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.02em]"
          style={OPSZ_144}
          initial={{ opacity: 0, y: 24 }}
          animate={headInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
        >
          Three photos. Three <span className="text-red">receipts.</span>
        </motion.h3>
        <motion.p
          className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-soft-ink font-medium"
          initial={{ opacity: 0 }}
          animate={headInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: EASE_FADE }}
        >
          HOVER OR TAP A CARD TO FLIP IT
        </motion.p>
      </div>

      {/* CARDS */}
      <div
        ref={gridRef}
        className="relative mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12 max-w-[1100px] mx-auto"
      >
        {CARDS.map((card, i) => (
          <AlbumCard key={card.src} card={card} index={i} dealt={gridInView} reduce={reduce} />
        ))}
      </div>
    </div>
  );
}

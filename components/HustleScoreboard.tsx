'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import { scrollToSection } from '@/lib/scrollToSection';

export default function HustleScoreboard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const fadeUp = (delay: number = 0, y: number = 24) => ({
    initial: { opacity: 0, y },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] as const },
  });

  return (
    <div ref={ref}>
      <motion.div
        className="px-6 sm:px-10 lg:px-16"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <TagBar
          left={
            <>
              <span className="text-ink">CHAPTER </span>
              <span className="text-red font-medium">02</span>
            </>
          }
          center={<span className="text-red">The Internship Years</span>}
          right="Bangalore · Pune · NYC · 2022–2025"
        />
      </motion.div>

      <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
        <motion.div className="mb-8 lg:mb-10" {...fadeUp(0.2)}>
          <Kicker>WHERE IT GOT REAL</Kicker>
        </motion.div>

        <div className="relative">
          <div className="flex items-start gap-4 lg:gap-8">
            <motion.span
              className="font-display italic font-black text-red text-[7.5rem] sm:text-[11rem] lg:text-[10rem] leading-[0.85] tracking-[-0.05em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              02
            </motion.span>

            <motion.span
              className="font-display italic font-black text-ink text-[3.75rem] sm:text-[5.75rem] lg:text-[6.25rem] leading-[1] tracking-[-0.03em] mt-2 lg:mt-4"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              Hustle
            </motion.span>
          </div>

          <div className="ml-[8rem] lg:ml-[13rem] mt-2 lg:mt-3">
            <motion.div
              className="w-[50px] lg:w-[60px] h-[3px] lg:h-[3.5px] bg-red mb-2 lg:mb-3"
              aria-hidden="true"
              initial={{ scaleX: 0, originX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.85, ease: [0.4, 0, 0.2, 1] }}
            />

            <motion.span
              className="font-display italic font-black text-ink text-[3.75rem] sm:text-[5.75rem] lg:text-[6.25rem] leading-[1] tracking-[-0.03em] block"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            >
              &amp; receipts
            </motion.span>
          </div>
        </div>

        <motion.div
          className="mt-12 lg:mt-16 bg-ink shadow-[12px_12px_0_#C8102E] p-6 lg:p-8"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.0, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex justify-between items-start gap-4 flex-wrap">
            <h3
              className="font-display italic font-black text-cream text-2xl lg:text-[2rem] leading-tight tracking-[-0.005em]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              The <span className="text-red">Scoreboard</span>
            </h3>

            <div className="text-right font-mono text-[10px] uppercase tracking-[0.025em] text-cream font-medium leading-[1.5]">
              ISSUE NO. 02 · THE HUSTLE
              <br />
              <span className="text-red">SEASON LINE · 2022–2025</span>
            </div>
          </div>

          <div className="mt-5 lg:mt-6 border-t border-cream" />

          <div className="mt-5 lg:mt-6 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-cream/40">
            {[
              {
                number: '— 01 OF 03',
                title: 'Tredence',
                role: 'DATA SCIENCE INTERN',
                where: 'Remote · India',
                when: "Dec '22 → Apr '23",
                domain: 'Clinical NLP',
                stack: 'Python · scikit-learn · SFS · NLTK · SpaCy',
                headline: '80%',
                copy: 'classification accuracy. First paper published.',
                delay: 1.7,
              },
              {
                number: '— 02 OF 03',
                title: 'Tech Mahindra',
                role: 'AI INTERN',
                where: 'Pune · On-Site',
                when: "Jan '24 → Jul '24",
                domain: 'GenAI · CV',
                stack: 'StyleGAN2 · XGBoost · ANN',
                headline: '90%',
                copy: 'synthetic face detection. Bravo Award.',
                delay: 1.85,
              },
              {
                number: '— 03 OF 03',
                title: 'New York Life',
                role: 'DATA SCIENCE INTERN',
                where: 'New York, NY',
                when: "May '25 → Aug '25",
                domain: 'Multi-modal RAG',
                stack: 'ColQwen2 · Amazon Titan V2 · OpenSearch',
                headline: '+15%',
                copy: 'recall. −800ms latency. No precision drop.',
                delay: 2.0,
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                className="md:px-6 first:md:pl-0 last:md:pr-0"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: item.delay, ease: [0.4, 0, 0.2, 1] }}
              >
                <div className="font-mono text-[9px] uppercase tracking-[0.025em] text-red font-medium">
                  {item.number}
                </div>

                <h4
                  className="font-display italic font-black text-cream text-[1.625rem] leading-tight tracking-[-0.005em] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  {item.title}
                </h4>

                <div className="font-mono text-[10px] uppercase tracking-[0.02em] text-red font-medium mt-1">
                  {item.role}
                </div>

                <dl className="mt-5 space-y-2">
                  {[
                    ['WHERE', item.where],
                    ['WHEN', item.when],
                    ['DOMAIN', item.domain],
                    ['STACK', item.stack],
                  ].map(([label, value]) => (
                    <div key={label} className="flex gap-4">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">
                        {label}
                      </dt>
                      <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 border-t border-cream/60" />

                <div className="mt-3">
                  <div className="font-mono text-[9px] uppercase tracking-[0.025em] text-cream font-medium">
                    HEADLINE
                  </div>

                  <motion.div
                    className="font-display italic font-black text-red text-4xl lg:text-[2.25rem] leading-tight tracking-[-0.005em] mt-2"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.7, delay: item.delay + 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {item.headline}
                  </motion.div>

                  <p className="font-body italic text-cream text-[12px] leading-[1.5] mt-2">
                    {item.copy}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 lg:mt-8 border-t border-cream" />

          <motion.div
            className="mt-3 flex justify-between items-center gap-4 flex-wrap"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 2.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-cream font-medium">
              <span className="text-red">Total Output</span>&nbsp;&nbsp;2 Papers · 1 Bravo Award · 1 Retriever in Prod
            </p>

            <p className="font-mono italic text-[10px] uppercase tracking-[0.02em] text-cream font-normal">
              — V. SANGHAVI, BOX SCORE
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-12 lg:mt-16 flex justify-between items-center gap-6 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 2.9, ease: [0.4, 0, 0.2, 1] }}
        >
          <p
            className="font-display italic font-normal text-soft-ink text-xl lg:text-2xl leading-[1.5] max-w-[700px]"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
          >
            Each one earned its own page. <span className="text-red font-bold italic">Turn the page</span> for the long reads.
          </p>

          <button
            type="button"
            onClick={() => scrollToSection('#hustle-nyl')}
            className="inline-flex items-center justify-center px-6 h-[50px] bg-ink text-cream font-mono text-[10px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span className="text-red">↓</span>&nbsp;&nbsp;SCROLL FOR THE LONG READS
          </button>
        </motion.div>
      </div>
    </div>
  );
}
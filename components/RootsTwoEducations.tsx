'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import { scrollToSection } from '@/lib/scrollToSection';

export default function RootsTwoEducations() {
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
        className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <TagBar
          left={
            <>
              <span className="text-ink">CHAPTER </span>
              <span className="text-red font-medium">01</span>
            </>
          }
          center={<span className="text-red">Part II · The Sharpening</span>}
          right="Vellore Institute of Technology · 2020–2024"
        />
      </motion.div>

      <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
        <motion.div className="mb-8 lg:mb-10" {...fadeUp(0.2)}>
          <Kicker>THE TWO GAINS</Kicker>
        </motion.div>

        <motion.p
          className="font-display italic font-bold text-ink text-3xl sm:text-5xl lg:text-[4rem] leading-[1.1] tracking-[-0.02em] max-w-[1200px]"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          VIT gave me <span className="text-red">two educations</span>.
          <br />
          One in code. One in people.
        </motion.p>

        <motion.div
          className="mt-12 lg:mt-16 border-t-[1.5px] border-ink"
          initial={{ scaleX: 0, originX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
        />

        <div className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <motion.div
              className="font-mono text-[13px] uppercase tracking-[0.05em] text-red font-bold"
              {...fadeUp(0.85)}
            >
              WHAT I LEARNED
            </motion.div>

            <motion.p
              className="font-display italic font-normal text-soft-ink text-xl lg:text-2xl leading-[1.3] mt-4"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              {...fadeUp(0.95)}
            >
              The technical foundation.
            </motion.p>

            <motion.div className="mt-12" {...fadeUp(1.1)}>
              <div className="font-mono text-[13px] uppercase tracking-[0.05em] text-soft-ink font-medium">
                SUBJECTS
              </div>
              <p
                className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.4] tracking-[-0.003em] mt-4"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                <span className="text-red font-bold">Machine Learning</span> · NLP · Computer Vision · Deep Learning · GenAI · Statistics
              </p>
            </motion.div>

            <motion.div className="mt-12" {...fadeUp(1.2)}>
              <div className="font-mono text-[13px] uppercase tracking-[0.05em] text-soft-ink font-medium">
                DOMAINS
              </div>
              <p
                className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.4] tracking-[-0.003em] mt-4"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                <span className="text-red font-bold">Clinical NLP</span> · Synthetic Media Detection · Multimodal Retrieval · Computer Vision
              </p>
            </motion.div>

            <motion.div className="mt-12" {...fadeUp(1.3)}>
              <div className="font-mono text-[13px] uppercase tracking-[0.05em] text-soft-ink font-medium">
                STACK
              </div>
              <p
                className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.4] tracking-[-0.003em] mt-4"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Python · SQL · <span className="text-red font-bold">scikit-learn</span> · XGBoost · PyTorch · TensorFlow · OpenCV · LangChain · LangGraph · FAISS · Transformers (Hugging Face) · NLTK · spaCy
              </p>
            </motion.div>

            <motion.div className="mt-12" {...fadeUp(1.4)}>
              <div className="font-mono text-[13px] uppercase tracking-[0.05em] text-soft-ink font-medium">
                SHIPPED
              </div>
              <p
                className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.4] tracking-[-0.003em] mt-4"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('#research-shelf')}
                  className="text-red font-bold underline decoration-red/40 underline-offset-4 hover:decoration-red transition-colors cursor-pointer bg-transparent border-0 p-0 font-display italic text-xl lg:text-2xl"
                >
                  3 research papers
                </button>
                {' '}· 2 internships ·{' '}
                <a
                  href="https://github.com/veer64/RAG_ChatBot_for_VIT_Vellore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink hover:text-red transition-colors"
                >
                  1 RAG chatbot before the hype
                </a>
              </p>
            </motion.div>
          </div>

          <div>
            <motion.div
              className="font-mono text-[12px] uppercase tracking-[0.035em] text-red font-bold"
              {...fadeUp(0.95)}
            >
              WHAT I BECAME
            </motion.div>

            <motion.p
              className="font-display italic font-normal text-soft-ink text-lg lg:text-xl leading-[1.1] mt-3"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              {...fadeUp(1.05)}
            >
              The human foundation.
            </motion.p>

            <motion.div
              className="mt-10 max-w-[560px] bg-ink shadow-[12px_12px_0_#C8102E] p-6 lg:p-7"
              initial={{ opacity: 0, x: 40, scale: 0.97 }}
              animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ duration: 1.0, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex justify-between items-center">
                <div className="font-mono text-[10px] uppercase tracking-[0.025em] text-cream font-medium">
                  EST. 2020 · VIT
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.025em] text-cream font-medium">
                  #64 · INDIA EDITION
                </div>
              </div>

              <div className="mt-4 border-t border-cream" />

              <h3
                className="font-display italic font-semibold text-cream text-3xl lg:text-4xl leading-tight mt-4 tracking-[0.01em]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                V. Sanghavi
              </h3>

              <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-medium mt-3">
                THE HUMAN STAT LINE
              </div>

              <div className="mt-2">
                {[
                  ['STATES OF INDIA', '29', 'red'],
                  ['YEARS IN VELLORE', '04', 'cream'],
                  ['MIDNIGHT MESS DEBATES', '∞', 'red'],
                  ['NIGHTS IN A 6-BED ROOM', '730', 'cream'],
                  ['LIVERPOOL MATCHES WATCHED', 'each one', 'cream-small'],
                ].map(([label, value, color], idx) => (
                  <motion.div
                    key={label}
                    className="flex justify-between items-center py-3 border-b border-cream/60"
                    initial={{ opacity: 0, x: 12 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 2.0 + idx * 0.12, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <div className="font-mono text-[11px] uppercase tracking-[0.025em] text-cream font-medium">
                      {label}
                    </div>
                    <div
                      className={`font-display italic leading-none ${
                        color === 'cream-small'
                          ? 'font-normal text-cream text-xl lg:text-[1.375rem]'
                          : `font-bold ${color === 'red' ? 'text-red' : 'text-cream'} text-3xl lg:text-4xl tracking-[-0.01em]`
                      }`}
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      {value}
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.p
                className="font-display italic font-normal text-cream text-[17px] leading-[1.45] mt-4"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 2.7, ease: [0.4, 0, 0.2, 1] }}
              >
                <span className="text-red">Total</span>: Roommates from Agra, lab partners from Kerala, teammates from the Northeast.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
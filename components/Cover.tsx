'use client';

import { motion } from 'framer-motion';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import PhotoCard from '@/components/PhotoCard';
import CountUp from '@/components/CountUp';
import { scrollToSection } from '@/lib/scrollToSection';

export default function Cover() {
  const scrollToChooseYourRead = () => {
    const target = document.querySelector('#choose-your-read') as HTMLElement | null;
    const header = document.querySelector('header') as HTMLElement | null;

    if (!target) {
      console.warn('Missing section target: #choose-your-read');
      return;
    }

    const headerHeight = header?.offsetHeight || 0;
    const extraOffset = 12;

    const finalTop = target.offsetTop - headerHeight - extraOffset;

    window.scrollTo({
      top: finalTop,
      behavior: 'smooth',
    });

    window.history.replaceState(null, '', '#choose-your-read');
  };

  return (
    <div className="scroll-mt-16">
      <div className="px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <TagBar
            left="ISSUE NO. 01"
            center="DECEMBER 2026"
            right="THE PORTFOLIO"
          />
        </motion.div>

        <div className="pt-12 lg:pt-16 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="mb-10 lg:mb-14"
              >
                <Kicker>A MAGAZINE, A PORTFOLIO, A STORY</Kicker>
              </motion.div>

              <h1
                className="font-display italic font-black text-ink text-[4.5rem] sm:text-[7rem] lg:text-[8.75rem] leading-[1.15] tracking-[-0.06em] uppercase"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  VEER
                </motion.span>

                <motion.span
                  className="block w-[80px] lg:w-[110px] h-[2px] bg-red my-2 lg:my-3"
                  aria-hidden="true"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 1.0, ease: [0.4, 0, 0.2, 1] }}
                />

                <motion.span
                  className="block pl-8 sm:pl-12 lg:pl-[8.75rem]"
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  SANGHAVI
                </motion.span>
              </h1>

              <motion.p
                className="font-display italic font-normal text-ink text-xl sm:text-2xl lg:text-[2.125rem] leading-[0.86] tracking-[-0.002em] mt-6 lg:mt-8"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.3, ease: [0.4, 0, 0.2, 1] }}
              >
                Half <span className="text-red">data scientist</span>. Half{' '}
                <span className="text-red">AI engineer</span>.
              </motion.p>

              <motion.div
                className="mt-12 lg:mt-16 max-w-[720px] border-y-[1.5px] border-solid border-ink grid grid-cols-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 1.6, ease: [0.4, 0, 0.2, 1] }}
              >
                <motion.div
                  className="px-5 py-4 border-r-[1px] border-solid border-ink"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.7, ease: [0.4, 0, 0.2, 1] }}
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-extrabold">
                    CURRENT
                  </div>
                  <div
                    className="font-display italic font-black text-ink text-[1.375rem] leading-tight mt-2"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    AI Engineer · AAA
                  </div>
                </motion.div>

                <motion.div
                  className="px-5 py-4 border-r-[1px] border-solid border-ink"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.85, ease: [0.4, 0, 0.2, 1] }}
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-extrabold">
                    INTERNSHIPS
                  </div>
                  <div
                    className="font-display italic font-black text-ink text-[2.625rem] leading-tight mt-2"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    <CountUp end={3} pad={2} duration={1.4} />
                  </div>
                </motion.div>

                <motion.div
                  className="px-5 py-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 2.0, ease: [0.4, 0, 0.2, 1] }}
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-extrabold">
                    Education
                  </div>
                  <div
                    className="font-display italic font-black text-ink text-[1.375rem] leading-tight mt-2"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    MS in DS @ ASU
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 2.3, ease: [0.4, 0, 0.2, 1] }}
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('#choose-your-read')}
                  className="inline-flex items-center justify-center gap-2 mt-8 lg:mt-10 w-[180px] h-[44px] bg-ink text-cream font-mono italic text-[11px] uppercase tracking-[0.025em] font-extrabold hover:opacity-90 hover:scale-[1.02] transition-all duration-200 cursor-pointer"
                >
                  ENTER THE STORY ↓
                </button>
              </motion.div>
            </div>

            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <PhotoCard
                src="/photos/veer-landing-page.png"
                alt="Veer Sanghavi photographed in Joshua Tree"
                width={480}
                height={640}
                label="COVER STAR"
                fig="FIG. 01"
                caption="Veer Sanghavi · photographed between two comebacks."
                captionRule
                priority
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
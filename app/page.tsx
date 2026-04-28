import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import Link from 'next/link';
import PhotoCard from '@/components/PhotoCard';

export default function Home() {
  return (
    <>
      {/* ============================================================
          SECTION 0 — COVER
          ============================================================ */}
      <section id="cover" className="scroll-mt-16">
        <div className="px-6 sm:px-10 lg:px-16">
          
          {/* TagBar */}
          <TagBar 
            left="ISSUE NO. 01"
            center="APRIL 2026"
            right="THE PORTFOLIO"
          />

          {/* Inner content wrapper: vertical spacing + grid */}
          <div className="pt-12 lg:pt-16 pb-12 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            
            {/* Left column */}
            <div className="lg:col-span-3">
              
              <div className="mb-10 lg:mb-14">
                <Kicker>A MAGAZINE, A PORTFOLIO, A STORY</Kicker>
              </div>

              {/* Headline */}
              <h1 
                className="font-display italic font-black text-ink text-[4.5rem] sm:text-[7rem] lg:text-[8.75rem] leading-[1.15] tracking-[-0.06em] uppercase"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                <span className="block">VEER</span>
                <span className="block w-[80px] lg:w-[110px] h-[2px] bg-red my-2 lg:my-3" aria-hidden="true"></span>
                <span className="block pl-8 sm:pl-12 lg:pl-[8.75rem]">SANGHAVI</span>
              </h1>

              {/* Tagline */}
              <p 
                className="font-display italic font-normal text-ink text-xl sm:text-2xl lg:text-[2.125rem] leading-[0.86] tracking-[-0.002em] mt-6 lg:mt-8"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Half <span className="text-red">data scientist</span>. Half <span className="text-red">AI engineer</span>.
              </p>

              {/* Stat strip */}
              <div className="mt-12 lg:mt-16 max-w-[720px] border-y-[1.5px] border-solid border-ink grid grid-cols-3">
                
                <div className="px-5 py-4 border-r-[1px] border-solid border-ink">
                  <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-extrabold">CURRENT</div>
                  <div className="font-display italic font-black text-ink text-[1.375rem] leading-tight mt-2" style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}>
                    AI Engineer · AAA
                  </div>
                </div>

                <div className="px-5 py-4 border-r-[1px] border-solid border-ink">
                  <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-extrabold">INTERNSHIPS</div>
                  <div className="font-display italic font-black text-ink text-[2.625rem] leading-tight mt-2" style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}>
                    03
                  </div>
                </div>

                <div className="px-5 py-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-extrabold">Education</div>
                  <div className="font-display italic font-black text-ink text-[1.375rem] leading-tight mt-2" style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}>
                    MS in DS @ ASU
                  </div>
                </div>

              </div>

              {/* CTA button — now an anchor link to #roots */}
              <Link
                href="#roots"
                scroll={false}
                className="inline-flex items-center justify-center gap-2 mt-8 lg:mt-10 w-[180px] h-[44px] bg-ink text-cream font-mono italic text-[11px] uppercase tracking-[0.025em] font-extrabold hover:opacity-90 transition-opacity"
              >
                ENTER THE STORY ↓
              </Link>

            </div>

            {/* Right column — photo */}
            <div className="lg:col-span-2">
              <PhotoCard
                src="/photos/veer-landing-page.png"
                alt="Veer Sanghavi photographed in Joshua Tree"
                width={480}
                height={640}
                label="COVER STAR"
                fig="FIG. 01"
                caption={"Veer Sanghavi · photographed\nbetween two comebacks."}
                captionRule
                priority
              />
            </div>

          </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 1 — ROOTS (placeholder)
          ============================================================ */}
      <section id="roots" className="scroll-mt-16 min-h-screen border-t-[1.5px] border-ink">
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          <Kicker>SECTION 1 — ROOTS · placeholder</Kicker>
        </div>
      </section>

      {/* ============================================================
          SECTION 2 — HUSTLE (placeholder)
          ============================================================ */}
      <section id="hustle" className="scroll-mt-16 min-h-screen border-t-[1.5px] border-ink">
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          <Kicker>SECTION 2 — HUSTLE · placeholder</Kicker>
        </div>
      </section>

      {/* ============================================================
          SECTION 3 — THE MOVE (placeholder)
          ============================================================ */}
      <section id="the-move" className="scroll-mt-16 min-h-screen border-t-[1.5px] border-ink">
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          <Kicker>SECTION 3 — THE MOVE · placeholder</Kicker>
        </div>
      </section>

      {/* ============================================================
          SECTION 4 — THE NEXT (placeholder)
          ============================================================ */}
      <section id="the-next" className="scroll-mt-16 min-h-screen border-t-[1.5px] border-ink">
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          <Kicker>SECTION 4 — THE NEXT · placeholder</Kicker>
        </div>
      </section>

    </>
  );
}
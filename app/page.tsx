import Masthead from '@/components/Masthead';
import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import Link from 'next/link';
import Image from 'next/image';
export default function Home() {
  return (
    <>
      <Masthead activePage="/" />
      
      {/* Outer wrapper: horizontal padding only */}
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
          
          {/* Left column (spans full width on mobile, 3 cols on lg) */}
          <div className="lg:col-span-3">
            
            {/* Kicker */}
            <div className="mb-10 lg:mb-14">
              <Kicker>A MAGAZINE, A PORTFOLIO, A STORY</Kicker>
            </div>

            {/* Headline block — single h1 with two lines */}
            <h1 
              className="font-display italic font-black text-ink text-[4.5rem] sm:text-[7rem] lg:text-[8.75rem] leading-[1.15] tracking-[-0.06em] uppercase"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
            >
              <span className="block">VEER</span>
              
              {/* Red line separator */}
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
              
              {/* Cell 1: CURRENT */}
              <div className="px-5 py-4 border-r-[1px] border-solid border-ink">
                <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-extrabold">
                  CURRENT
                </div>
                <div 
                  className="font-display italic font-black text-ink text-[1.375rem] leading-tight mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  AI Engineer · AAA
                </div>
              </div>

              {/* Cell 2: INTERNSHIPS */}
              <div className="px-5 py-4 border-r-[1px] border-solid border-ink">
                <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-extrabold">
                  INTERNSHIPS
                </div>
                <div 
                  className="font-display italic font-black text-ink text-[2.625rem] leading-tight mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  03
                </div>
              </div>

              {/* Cell 3: Education */}
              <div className="px-5 py-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-extrabold">
                  Education
                </div>
                <div 
                  className="font-display italic font-black text-ink text-[1.375rem] leading-tight mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  MS in DS @ ASU
                </div>
              </div>

            </div>

            {/* CTA button */}
            <Link
              href="/roots"
              className="inline-flex items-center justify-center gap-2 mt-8 lg:mt-10 w-[180px] h-[44px] bg-ink text-cream font-mono italic text-[11px] uppercase tracking-[0.025em] font-extrabold hover:opacity-90 transition-opacity"
            >
              ENTER THE STORY ↓
            </Link>

          </div>

          {/* Right column — photo card + caption */}
          <div className="lg:col-span-2">
            
            {/* Photo card with red drop shadow */}
            <div className="relative w-full max-w-[480px] aspect-[3/4] border-[1.5px] border-ink shadow-[12px_12px_0_#C8102E]">
              
              <Image
                src="/photos/veer-landing-page.png"
                alt="Veer Sanghavi photographed in Joshua Tree"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />

              {/* COVER STAR tab — top-left */}
              <div className="absolute top-[20px] left-[16px] bg-red px-3 py-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.09em] text-cream font-extrabold">
                  COVER STAR
                </span>
              </div>

              {/* FIG. 01 marker — top-right */}
              <div className="absolute top-[20px] right-[16px]">
                <span className="font-mono text-[9px] uppercase tracking-[0.025em] text-red font-medium">
                  FIG. 01
                </span>
              </div>

            </div>

            {/* Red rule above caption */}
            <div className="mt-6 w-[40px] h-[2px] bg-red" aria-hidden="true"></div>

            {/* Caption */}
            <p
              className="mt-3 font-display italic font-black text-ink text-[1rem] leading-[1.25] max-w-[480px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              Veer Sanghavi · photographed<br />
              between two comebacks.
            </p>

          </div>

        </div>
        </div>

      </div>
    </>
  );
}
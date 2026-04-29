import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import Link from 'next/link';
import PhotoCard from '@/components/PhotoCard';
import Image from 'next/image';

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
          SECTION 1 — ROOTS · Frame 1: Brother in Kashmir
          ============================================================ */}
      <section id="roots" className="scroll-mt-16">
        
        {/* TagBar specific to Roots / Frame 1 */}
        <div className="px-6 sm:px-10 lg:px-16">
          <TagBar
            left={<><span className="text-ink">CHAPTER </span><span className="text-red font-bold">01</span></>}
            center="THE INDIA YEARS"
            right="Pune · Vellore · 2002–2024"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

            {/* LEFT COLUMN */}
            <div className="lg:col-span-3">

              {/* Kicker */}
              <div className="mb-8 lg:mb-10">
                <Kicker>WHERE IT ALL BEGAN</Kicker>
              </div>

               {/* Headline composition: 01 + Roots / & Origins */}
              <div className="relative">
                {/* Top row: 01 (red) and Roots (ink) side by side */}
                <div className="flex items-start gap-4 lg:gap-8">
                  <span 
                    className="font-display italic font-black text-red text-[7rem] sm:text-[11rem] lg:text-[15rem] leading-[0.85] tracking-[-0.05em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    01
                  </span>
                  <span 
                    className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1.1] tracking-[-0.03em] mt-4 lg:mt-8"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    Roots
                  </span>
                </div>
                
                {/* Red rule between Roots and & Origins */}
                <div className="w-[55px] h-[3px] bg-red mt-2 mb-2 lg:mt-3 lg:mb-3 ml-[6.5rem] lg:ml-[14rem]" aria-hidden="true"></div>
                
                 {/* Bottom row: & Origins, indented to align under "Roots" */}
                <div className="ml-[7.5rem] lg:ml-[17rem] -mt-4 lg:-mt-6">
                  <span 
                    className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1] tracking-[-0.03em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    &amp; Origins
                  </span>
                </div>
              </div>

              {/* Body lead — two lines with mid-line emphasis */}
              <p
                className="font-display italic font-normal text-ink text-lg sm:text-xl lg:text-2xl leading-[1.6] tracking-[-0.003em] mt-10 lg:mt-14 max-w-[640px]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Before the code, <span className="text-red font-bold">there was a court.</span><br />
                Before the models, there was a brother.
              </p>

              {/* Stat strip: 3 cells, no vertical dividers */}
              <div className="mt-10 lg:mt-14 max-w-[640px] border-y-[1px] border-solid border-ink grid grid-cols-3">
                <div className="py-4 pr-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">LOCATION</div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">INDIA</div>
                </div>
                <div className="py-4 px-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">YEARS</div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">2002 – 2024</div>
                </div>
                <div className="py-4 pl-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">CAST</div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">NISHANT · MUMMY &amp; DADDY · ME</div>
                </div>
              </div>

              {/* Pull quote panel */}
              <div className="mt-10 lg:mt-14 max-w-[670px]">
                
                {/* IN ONE LINE kicker */}
                <div className="mb-4 lg:mb-6">
                  <Kicker>IN ONE LINE</Kicker>
                </div>

                {/* The quote */}
                <p
                  className="font-display italic font-normal text-ink text-2xl sm:text-3xl lg:text-[2rem] leading-[1.25] tracking-[-0.005em]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  My brother put a <span className="text-red font-bold">basketball</span> in my hand and a dataset on my screen. I never stopped dribbling either one.
                </p>

                {/* Red rule + dedication */}
                <div className="mt-6 w-[99px] h-[3px] bg-red" aria-hidden="true"></div>
                <p className="font-mono text-[11px] uppercase tracking-[0.03em] text-ink font-medium mt-3">
                  — FOR <span className="text-red">NISHANT</span>
                </p>

              </div>

            </div>

            {/* RIGHT COLUMN — Photo */}
            <div className="lg:col-span-2">
              <PhotoCard
                src="/photos/veer%20and%20brother.png"
                alt="Nishant and Veer in Kashmir, around 2010"
                width={520}
                height={390}
                label="CHAPTER 01"
                fig="FIG. 02"
                caption={"NISHANT · VEER · KASHMIR · ~2010"}
              />

              {/* Caption body — "The first person..." in italic Fraunces with red emphasis */}
              <p
                className="font-display italic font-normal text-ink text-base lg:text-[1rem] leading-[1.4] mt-3 max-w-[520px]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                <span className="text-red font-bold">The first person</span> who showed me something was cool before the world decided it was.
              </p>

            </div>

          </div>
        </div>
        {/* ============================================================
            FRAME 2 (Vellore A) — Sophomore vs. Senior
            ============================================================ */}
        
        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">CHAPTER </span><span className="text-red font-medium">01</span></>}
            center={<span className="text-red">Part II · The Sharpening</span>}
            right="Vellore Institute of Technology · 2020–2024"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          
          {/* Kicker */}
          <div className="mb-8 lg:mb-10">
            <Kicker>FOUR YEARS OF VELLORE</Kicker>
          </div>

          {/* Hero statement headline */}
          <p
            className="font-display italic font-normal text-ink text-3xl sm:text-5xl lg:text-[4rem] leading-[1.1] tracking-[-0.02em] max-w-[1200px]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
          >
            Arrived as an 18-year-old with a basketball. Left with{' '}
            <span className="text-red font-bold">three papers</span>,{' '}
            <span className="text-red font-bold">two internships</span>, and a builder&apos;s instinct.
          </p>

          {/* Two-photo comparison grid */}
          <div className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* Sophomore card */}
            <div>
              <PhotoCard
                src="/photos/vit%20friends%20sophomore.png"
                alt="VIT friends, sophomore year (2022)"
                width={540}
                height={400}
                label="2022 · SOPHOMORE"
              />
              
              {/* Caption rule + label + body */}
              <div className="mt-6 max-w-[540px]">
                <div className="border-t-[1.5px] border-ink"></div>
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium mt-3">
                  WHO I ARRIVED AS
                </div>
                <p
                  className="font-display italic font-normal text-ink text-lg leading-[1.3] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  An 18-year-old from Pune with a basketball, a laptop, and{' '}
                  <span className="text-red font-bold">no idea</span> what he was doing yet.
                </p>
              </div>
            </div>

            {/* Senior card */}
            <div>
              <PhotoCard
                src="/photos/vit%20friends%20senior%20year.png"
                alt="VIT friends, senior year (2024)"
                width={540}
                height={400}
                label="2024 · SENIOR"
              />
              
              {/* Caption rule + label + body */}
              <div className="mt-6 max-w-[540px]">
                <div className="border-t-[1.5px] border-ink"></div>
                <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium mt-3">
                  WHO I LEFT AS
                </div>
                <p
                  className="font-display italic font-normal text-ink text-lg leading-[1.3] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  A builder. <span className="text-red font-bold italic">Three publications</span> in. Two internships shipped. Ready for the US.
                </p>
              </div>
            </div>

          </div>

        </div>
        {/* ============================================================
            FRAME 3 (Vellore B) — The Human Stat Card
            ============================================================ */}
        
        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">CHAPTER </span><span className="text-red font-medium">01</span></>}
            center={<span className="text-red">Part II · The Sharpening</span>}
            right="Vellore Institute of Technology · 2020–2024"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          
          {/* Kicker */}
          <div className="mb-8 lg:mb-10">
            <Kicker>THE TWO GAINS</Kicker>
          </div>

          {/* Hero headline */}
          <p
            className="font-display italic font-bold text-ink text-3xl sm:text-5xl lg:text-[4rem] leading-[1.1] tracking-[-0.02em] max-w-[1200px]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
          >
            VIT gave me <span className="text-red">two educations</span>.
            <br />
            One in code. One in people.
          </p>

          {/* Horizontal rule below headline */}
          <div className="mt-12 lg:mt-16 border-t-[1.5px] border-ink"></div>

          {/* Two-column layout: technical CV (left) + stat card (right) */}
          <div className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* LEFT COLUMN — technical CV */}
            <div>
              
              {/* Column headers */}
              <div className="font-mono text-[12px] uppercase tracking-[0.035em] text-red font-bold">
                WHAT I LEARNED
              </div>
              <p
                className="font-display italic font-normal text-soft-ink text-lg lg:text-xl leading-[1.1] mt-3"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The technical foundation.
              </p>

              {/* SUBJECTS */}
              <div className="mt-10">
                <div className="font-mono text-[10px] uppercase tracking-[0.025em] text-ink font-medium">
                  SUBJECTS
                </div>
                <p
                  className="font-display italic font-normal text-ink text-lg lg:text-[1.375rem] leading-[1.1] tracking-[-0.003em] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  <span className="text-red font-bold">Machine Learning</span> · NLP · Computer Vision · Deep Learning · GenAI · Statistics
                </p>
              </div>

              {/* STACK */}
              <div className="mt-8">
                <div className="font-mono text-[10px] uppercase tracking-[0.025em] text-ink font-medium">
                  STACK
                </div>
                <p
                  className="font-display italic font-normal text-ink text-lg lg:text-[1.375rem] leading-[1.1] tracking-[-0.003em] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Python · SQL · <span className="text-red font-bold">scikit-learn</span> · XGBoost · PyTorch · TensorFlow · OpenCV · LangChain · LangGraph · FAISS · Transformers (Hugging Face) · NLTK · spaCy
                </p>
              </div>

              {/* SHIPPED */}
              <div className="mt-8">
                <div className="font-mono text-[10px] uppercase tracking-[0.025em] text-ink font-medium">
                  SHIPPED
                </div>
                <p
                  className="font-display italic font-normal text-ink text-lg lg:text-[1.375rem] leading-[1.1] tracking-[-0.003em] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  <span className="text-red font-bold">3 research papers</span> · 2 internships · 1 RAG chatbot before the hype
                </p>
              </div>

            </div>

            {/* RIGHT COLUMN — column headers + stat card */}
            <div>
              
              {/* Column headers */}
              <div className="font-mono text-[12px] uppercase tracking-[0.035em] text-red font-bold">
                WHAT I BECAME
              </div>
              <p
                className="font-display italic font-normal text-soft-ink text-lg lg:text-xl leading-[1.1] mt-3"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The human foundation.
              </p>

              {/* The Stat Card — dark panel with red shadow */}
              <div className="mt-10 max-w-[560px] bg-ink shadow-[12px_12px_0_#C8102E] p-6 lg:p-7">
                
                {/* Header row */}
                <div className="flex justify-between items-center">
                  <div className="font-mono text-[10px] uppercase tracking-[0.025em] text-cream font-medium">
                    EST. 2020 · VIT
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.025em] text-cream font-medium">
                    #64 · INDIA EDITION
                  </div>
                </div>

                {/* Top white divider */}
                <div className="mt-4 border-t border-cream"></div>

                {/* Name */}
                <h3
                  className="font-display italic font-semibold text-cream text-3xl lg:text-4xl leading-tight mt-4 tracking-[0.01em]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  V. Sanghavi
                </h3>

                {/* Stat line label */}
                <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-red font-medium mt-3">
                  THE HUMAN STAT LINE
                </div>

                {/* Stat rows */}
                <div className="mt-2">
                  
                  {/* Row 1: STATES OF INDIA → 29 (red) */}
                  <div className="flex justify-between items-center py-3 border-b border-cream/60">
                    <div className="font-mono text-[11px] uppercase tracking-[0.025em] text-cream font-medium">
                      STATES OF INDIA
                    </div>
                    <div
                      className="font-display italic font-bold text-red text-3xl lg:text-4xl leading-none tracking-[-0.01em]"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      29
                    </div>
                  </div>

                  {/* Row 2: YEARS IN VELLORE → 04 (cream) */}
                  <div className="flex justify-between items-center py-3 border-b border-cream/60">
                    <div className="font-mono text-[11px] uppercase tracking-[0.025em] text-cream font-medium">
                      YEARS IN VELLORE
                    </div>
                    <div
                      className="font-display italic font-bold text-cream text-3xl lg:text-4xl leading-none tracking-[-0.01em]"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      04
                    </div>
                  </div>

                  {/* Row 3: MIDNIGHT MESS DEBATES → ∞ (red) */}
                  <div className="flex justify-between items-center py-3 border-b border-cream/60">
                    <div className="font-mono text-[11px] uppercase tracking-[0.025em] text-cream font-medium">
                      MIDNIGHT MESS DEBATES
                    </div>
                    <div
                      className="font-display italic font-bold text-red text-3xl lg:text-4xl leading-none tracking-[-0.01em]"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      ∞
                    </div>
                  </div>

                  {/* Row 4: NIGHTS IN A 6-BED ROOM → 730 (cream) */}
                  <div className="flex justify-between items-center py-3 border-b border-cream/60">
                    <div className="font-mono text-[11px] uppercase tracking-[0.025em] text-cream font-medium">
                      NIGHTS IN A 6-BED ROOM
                    </div>
                    <div
                      className="font-display italic font-bold text-cream text-3xl lg:text-4xl leading-none tracking-[-0.01em]"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      730
                    </div>
                  </div>

                  {/* Row 5: LIVERPOOL MATCHES WATCHED → every one (cream, smaller) */}
                  <div className="flex justify-between items-center py-3 border-b border-cream/60">
                    <div className="font-mono text-[11px] uppercase tracking-[0.025em] text-cream font-medium">
                      LIVERPOOL MATCHES WATCHED
                    </div>
                    <div
                      className="font-display italic font-normal text-cream text-xl lg:text-[1.375rem] leading-none"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      every one
                    </div>
                  </div>

                </div>

                {/* Footer */}
                <p
                  className="font-display italic font-normal text-cream text-sm leading-[1.4] mt-4"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  <span className="text-red">Total</span>: Roommates from Agra, lab partners from Kerala, teammates from the Northeast.
                </p>

              </div>

            </div>

          </div>

        </div>
        {/* ============================================================
            FRAME 4 (Closing) — Four-year timeline + receipt + handoff
            ============================================================ */}
        
        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">CHAPTER </span><span className="text-red font-medium">01</span></>}
            center={<span className="text-red">Part III · The Closing</span>}
            right="Vellore Institute of Technology · 2020–2024"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          
          {/* Kicker */}
          <div className="mb-8 lg:mb-10">
            <Kicker>THE RECEIPTS · IN ORDER</Kicker>
          </div>

          {/* Hero headline */}
          <p
            className="font-display italic font-bold text-ink text-3xl sm:text-5xl lg:text-[4rem] leading-[1.1] tracking-[-0.02em] max-w-[1200px]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
          >
            Four years. <span className="text-red">Four milestones.</span>
          </p>

          {/* Horizontal timeline — 4 cells */}
          <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

            {/* Year 20 */}
            <div>
              <div
                className="font-display italic font-black text-red text-5xl lg:text-[4rem] leading-none tracking-[-0.02em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                20
              </div>
              <div className="mt-4 border-t-[1.5px] border-ink"></div>
              <h4 className="font-display font-semibold text-ink text-lg lg:text-xl leading-tight mt-4 tracking-[-0.003em]">
                VIT · Year One
              </h4>
              <p className="font-body text-soft-ink text-[13px] leading-[1.5] mt-3">
                Computer Science, wide-eyed. First loss function that actually trained.
              </p>
            </div>

            {/* Year 22 */}
            <div>
              <div
                className="font-display italic font-black text-red text-5xl lg:text-[4rem] leading-none tracking-[-0.02em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                22
              </div>
              <div className="mt-4 border-t-[1.5px] border-ink"></div>
              <h4 className="font-display font-semibold text-ink text-lg lg:text-xl leading-tight mt-4 tracking-[-0.003em]">
                Tredence · First Shot
              </h4>
              <p className="font-body text-soft-ink text-[13px] leading-[1.5] mt-3">
                Clinical text classification, <span className="text-red font-bold italic">80% accuracy</span>. First real dataset, first real team.
              </p>
            </div>

            {/* Year 23 */}
            <div>
              <div
                className="font-display italic font-black text-red text-5xl lg:text-[4rem] leading-none tracking-[-0.02em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                23
              </div>
              <div className="mt-4 border-t-[1.5px] border-ink"></div>
              <h4 className="font-display font-semibold text-ink text-lg lg:text-xl leading-tight mt-4 tracking-[-0.003em]">
                Three Papers Published
              </h4>
              <p className="font-body text-soft-ink text-[13px] leading-[1.5] mt-3">
                Clinical text classification, Drowsiness detection, Facial clustering — <span className="text-red font-bold italic">three in a year</span>.
              </p>
            </div>

            {/* Year 24 */}
            <div>
              <div
                className="font-display italic font-black text-red text-5xl lg:text-[4rem] leading-none tracking-[-0.02em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                24
              </div>
              <div className="mt-4 border-t-[1.5px] border-ink"></div>
              <h4 className="font-display font-semibold text-ink text-lg lg:text-xl leading-tight mt-4 tracking-[-0.003em]">
                Tech Mahindra · Breakthrough
              </h4>
              <p className="font-body text-soft-ink text-[13px] leading-[1.5] mt-3">
                StyleGAN2 + XGBoost. <span className="text-red font-bold italic">~99% accuracy</span>. Proof I could actually do this.
              </p>
            </div>

          </div>

          {/* Bottom half: pull quote (left) + photo (right) */}
          <div className="mt-20 lg:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* LEFT: Pull quote */}
            <div>
              
              <div className="mb-6 lg:mb-8">
                <Kicker>BUT THE REAL RECEIPT</Kicker>
              </div>

              <p
                className="font-display italic font-black text-ink text-5xl sm:text-6xl lg:text-[4.75rem] leading-[0.95] tracking-[-0.02em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                <span className="text-red">The three</span><br />
                who made<br />
                the same leap.
              </p>

              {/* End-of-chapter block */}
              <div className="mt-16 lg:mt-20">
                <div className="font-mono text-[11px] uppercase tracking-[0.035em] text-red font-medium">
                  END OF CHAPTER 01
                </div>
                <div className="mt-2 flex items-center gap-6 flex-wrap">
                  <h3
                    className="font-display italic font-black text-ink text-4xl lg:text-5xl leading-tight tracking-[-0.01em]"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    Roots planted.
                  </h3>
                  
                  {/* CTA button */}
                  <Link
                    href="#hustle"
                    scroll={false}
                    className="inline-flex items-center justify-center px-5 h-[46px] bg-ink text-cream font-mono text-[13px] uppercase tracking-[0.03em] font-medium hover:opacity-90 transition-opacity"
                  >
                    <span className="text-red">02 →</span>&nbsp;<span>THE HUSTLE</span>
                  </Link>
                </div>
              </div>

            </div>

            {/* RIGHT: Photo + caption */}
            <div>
              <PhotoCard
                src="/photos/veer%20rashi%20nandhu.png"
                alt="Veer with two friends from VIT, class of 2024"
                width={540}
                height={405}
              />

              {/* Caption below photo */}
              <div className="mt-6 max-w-[540px]">
                <div className="font-mono text-[11px] uppercase tracking-[0.025em] text-ink font-medium">
                  VELLORE · CLASS OF &apos;24 · THREE OF US
                </div>
                <p
                  className="font-display italic font-normal text-ink text-base leading-[1.5] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  The Liverpool crest wasn&apos;t planned. <span className="text-red font-bold italic">Neither was any of this.</span>
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ============================================================
          SECTION 2 — HUSTLE · Frame 1: The Scoreboard
          ============================================================ */}
      <section id="hustle" className="scroll-mt-16">
        
        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16">
          <TagBar
            left={<><span className="text-ink">CHAPTER </span><span className="text-red font-medium">02</span></>}
            center={<span className="text-red">The Internship Years</span>}
            right="Bangalore · Pune · NYC · 2022–2025"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">

          {/* Kicker */}
          <div className="mb-8 lg:mb-10">
            <Kicker>WHERE IT GOT REAL</Kicker>
          </div>

          {/* Headline composition: 02 + Hustle / & receipts */}
          <div className="relative">
            <div className="flex items-start gap-4 lg:gap-8">
              <span 
                className="font-display italic font-black text-red text-[6rem] sm:text-[9rem] lg:text-[7.5rem] leading-[0.85] tracking-[-0.05em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                02
              </span>
              <span 
                className="font-display italic font-black text-ink text-[3rem] sm:text-[4.5rem] lg:text-[4.75rem] leading-[1] tracking-[-0.03em] mt-2 lg:mt-4"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                Hustle
              </span>
            </div>
            
            <div className="ml-[6.5rem] lg:ml-[10rem] mt-2 lg:mt-3">
              <div className="w-[40px] lg:w-[50px] h-[3px] lg:h-[3.5px] bg-red mb-2 lg:mb-3" aria-hidden="true"></div>
              <span 
                className="font-display italic font-black text-ink text-[3rem] sm:text-[4.5rem] lg:text-[4.75rem] leading-[1] tracking-[-0.03em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                &amp; receipts
              </span>
            </div>
          </div>

          {/* THE SCOREBOARD — dark panel */}
          <div className="mt-12 lg:mt-16 bg-ink shadow-[12px_12px_0_#C8102E] p-6 lg:p-8">

            {/* Header row */}
            <div className="flex justify-between items-start gap-4 flex-wrap">
              <h3
                className="font-display italic font-black text-cream text-2xl lg:text-[2rem] leading-tight tracking-[-0.005em]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The <span className="text-red">Scoreboard</span>
              </h3>
              <div className="text-right font-mono text-[10px] uppercase tracking-[0.025em] text-cream font-medium leading-[1.5]">
                ISSUE NO. 02 · THE HUSTLE<br />
                <span className="text-red">SEASON LINE · 2022–2025</span>
              </div>
            </div>

            {/* Top horizontal divider */}
            <div className="mt-5 lg:mt-6 border-t border-cream"></div>

            {/* Three columns */}
            <div className="mt-5 lg:mt-6 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-cream/40">

              {/* Column 1: Tredence */}
              <div className="md:px-6 first:md:pl-0">
                <div className="font-mono text-[9px] uppercase tracking-[0.025em] text-red font-medium">— 01 OF 03</div>
                <h4
                  className="font-display italic font-black text-cream text-[1.625rem] leading-tight tracking-[-0.005em] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Tredence
                </h4>
                <div className="font-mono text-[10px] uppercase tracking-[0.02em] text-red font-medium mt-1">DATA SCIENCE INTERN</div>

                {/* Metadata grid */}
                <dl className="mt-5 space-y-2">
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">WHERE</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">Remote · India</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">WHEN</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">Dec &apos;22 → Apr &apos;23</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">DOMAIN</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">Clinical NLP</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">STACK</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">Python · scikit-learn · SFS · NLTK · SpaCy</dd>
                  </div>
                </dl>

                {/* Mini divider */}
                <div className="mt-5 border-t border-cream/60"></div>

                {/* Headline + big stat */}
                <div className="mt-3">
                  <div className="font-mono text-[9px] uppercase tracking-[0.025em] text-cream font-medium">HEADLINE</div>
                  <div
                    className="font-display italic font-black text-red text-4xl lg:text-[2.25rem] leading-tight tracking-[-0.005em] mt-2"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    80%
                  </div>
                  <p className="font-body italic text-cream text-[12px] leading-[1.5] mt-2">
                    classification accuracy. First paper published.
                  </p>
                </div>
              </div>

              {/* Column 2: Tech Mahindra */}
              <div className="md:px-6">
                <div className="font-mono text-[9px] uppercase tracking-[0.025em] text-red font-medium">— 02 OF 03</div>
                <h4
                  className="font-display italic font-black text-cream text-[1.625rem] leading-tight tracking-[-0.005em] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Tech Mahindra
                </h4>
                <div className="font-mono text-[10px] uppercase tracking-[0.02em] text-red font-medium mt-1">AI INTERN</div>

                <dl className="mt-5 space-y-2">
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">WHERE</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">Pune · On-Site</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">WHEN</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">Jan &apos;24 → Jul &apos;24</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">DOMAIN</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">GenAI · CV</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">STACK</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">StyleGAN2 · XGBoost · ANN</dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-cream/60"></div>

                <div className="mt-3">
                  <div className="font-mono text-[9px] uppercase tracking-[0.025em] text-cream font-medium">HEADLINE</div>
                  <div
                    className="font-display italic font-black text-red text-4xl lg:text-[2.25rem] leading-tight tracking-[-0.005em] mt-2"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    ~99%
                  </div>
                  <p className="font-body italic text-cream text-[12px] leading-[1.5] mt-2">
                    synthetic face detection. Bravo Award.
                  </p>
                </div>
              </div>

              {/* Column 3: New York Life */}
              <div className="md:px-6 last:md:pr-0">
                <div className="font-mono text-[9px] uppercase tracking-[0.025em] text-red font-medium">— 03 OF 03</div>
                <h4
                  className="font-display italic font-black text-cream text-[1.625rem] leading-tight tracking-[-0.005em] mt-2"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  New York Life
                </h4>
                <div className="font-mono text-[10px] uppercase tracking-[0.02em] text-red font-medium mt-1">DATA SCIENCE INTERN</div>

                <dl className="mt-5 space-y-2">
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">WHERE</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">New York, NY</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">WHEN</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">May &apos;25 → Aug &apos;25</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">DOMAIN</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">Multi-modal RAG</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium min-w-[60px]">STACK</dt>
                    <dd className="font-mono text-[10px] uppercase tracking-[0.02em] text-cream font-medium">ColQwen2 · Amazon Titan V2 · OpenSearch</dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-cream/60"></div>

                <div className="mt-3">
                  <div className="font-mono text-[9px] uppercase tracking-[0.025em] text-cream font-medium">HEADLINE</div>
                  <div
                    className="font-display italic font-black text-red text-4xl lg:text-[2.25rem] leading-tight tracking-[-0.005em] mt-2"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    +15%
                  </div>
                  <p className="font-body italic text-cream text-[12px] leading-[1.5] mt-2">
                    recall. −800ms latency. No precision drop.
                  </p>
                </div>
              </div>

            </div>

            {/* Bottom divider */}
            <div className="mt-6 lg:mt-8 border-t border-cream"></div>

            {/* Footer row */}
            <div className="mt-3 flex justify-between items-center gap-4 flex-wrap">
              <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-cream font-medium">
                <span className="text-red">Total Output</span>&nbsp;&nbsp;2 Papers · 1 Bravo Award · 1 Retriever in Prod
              </p>
              <p className="font-mono italic text-[10px] uppercase tracking-[0.02em] text-cream font-normal">
                — V. SANGHAVI, BOX SCORE
              </p>
            </div>

          </div>

          {/* Bottom transition section */}
          <div className="mt-12 lg:mt-16 flex justify-between items-center gap-6 flex-wrap">
            <p
              className="font-display italic font-normal text-soft-ink text-base lg:text-[1.0625rem] leading-[1.5] max-w-[600px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              Each one earned its own page. <span className="text-red font-bold italic">Turn the page</span> for the long reads.
            </p>
            
            <Link
              href="#hustle-nyl-1"
              scroll={false}
              className="inline-flex items-center justify-center px-6 h-[50px] bg-ink text-cream font-mono text-[10px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity"
            >
              <span className="text-red">↓</span>&nbsp;&nbsp;SCROLL FOR THE LONG READS
            </Link>
          </div>

        </div>
        {/* ============================================================
            HUSTLE FRAME 2 — NY Life Pt I: The System
            ============================================================ */}
        
        {/* Anchor target for the "↓ SCROLL FOR THE LONG READS" CTA above */}
        <div id="hustle-nyl-1" className="scroll-mt-16"></div>

        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">Feature </span><span className="text-red font-medium">01</span><span className="text-ink"> of 03</span></>}
            center={<span className="text-red">New York Life · Part I · The System</span>}
            right="NYC · SUMMER 2025"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">

          {/* Kicker */}
          <div className="mb-8 lg:mb-10">
            <Kicker>THE FIRST LONG READ</Kicker>
          </div>

          {/* Header row: hero headline (left) + intro paragraph (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

            {/* Hero headline — spans 7 columns on desktop */}
            <div className="lg:col-span-7">
              <h2
                className="font-display italic font-black text-ink text-4xl sm:text-6xl lg:text-[4.75rem] leading-[1.05] tracking-[-0.025em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                Teaching a retriever<br />
                to see <span className="text-red">and</span> read<br />
                at the same time.
              </h2>
            </div>

            {/* Intro paragraph — spans 5 columns on desktop */}
            <div className="lg:col-span-5 lg:pt-6">
              <p
                className="font-display italic font-normal text-ink text-base lg:text-lg leading-[1.55] tracking-[-0.003em] max-w-[500px]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Insurance PDFs are <span className="text-red font-bold not-italic">messy</span> — dense text, charts, forms, stamped scans. A text-only retriever misses the visual stuff. A vision-only one forgets the words. <span className="text-red font-bold">So I built one that does both</span>, and an evaluation harness to prove it.
              </p>
            </div>

          </div>

          {/* The diagram (SVG) */}
          <div className="mt-12 lg:mt-16">
            <Image
              src="/photos/nyl-retrieval-diagram.svg"
              alt="Retrieval engine architecture — query splits into vision encoder (ColQwen2) and text encoder (Titan V2) branches, scores interpolate, dynamic cut selects top-K pages"
              width={1380}
              height={502}
              className="w-full h-auto"
            />
          </div>

          {/* Legend strip — A/B/C/D descriptions */}
          <div className="mt-8 lg:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 border-t-[1.5px] border-ink pt-6 lg:pt-8">

            {/* A — PARALLEL, NOT STACKED */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 rounded-full bg-red flex items-center justify-center">
                  <span className="font-display italic font-black text-cream text-base leading-none" style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}>A</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.04em] text-ink font-semibold">
                  PARALLEL, NOT STACKED
                </div>
              </div>
              <p
                className="font-display italic font-normal text-ink text-[14px] leading-[1.45]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Two encoders, one query, running in <span className="text-red font-bold">parallel</span>. Each produces its own per-page score.
              </p>
            </div>

            {/* B — INTERPOLATED, NOT CONCATENATED */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 rounded-full bg-red flex items-center justify-center">
                  <span className="font-display italic font-black text-cream text-base leading-none" style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}>B</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.04em] text-ink font-semibold">
                  INTERPOLATED, NOT CONCATENATED
                </div>
              </div>
              <p
                className="font-display italic font-normal text-ink text-[14px] leading-[1.45]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Scores combined via a <span className="text-red font-bold">weighted sum</span>. <span className="text-red font-bold">Grid searched</span> α across 5 values, plus Top-K and threshold settings.
              </p>
            </div>

            {/* C — TUNED PER CONFIG */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 rounded-full bg-red flex items-center justify-center">
                  <span className="font-display italic font-black text-cream text-base leading-none" style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}>C</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.04em] text-ink font-semibold">
                  TUNED PER CONFIG
                </div>
              </div>
              <p
                className="font-display italic font-normal text-ink text-[14px] leading-[1.45]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Best α depends on the <span className="text-red font-bold">document set and query type</span> — selected empirically from the grid search.
              </p>
            </div>

            {/* D — DYNAMIC, NOT FIXED */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 rounded-full bg-red flex items-center justify-center">
                  <span className="font-display italic font-black text-cream text-base leading-none" style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}>D</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.04em] text-ink font-semibold">
                  DYNAMIC, NOT FIXED
                </div>
              </div>
              <p
                className="font-display italic font-normal text-ink text-[14px] leading-[1.45]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Threshold cuts at the <span className="text-red font-bold">biggest ratio spike</span> between <span className="text-red font-bold">consecutive scores</span>.
              </p>
            </div>

          </div>

          {/* Closing transition row: text (left) + CTA button (right) */}
          <div className="mt-12 lg:mt-16 flex justify-between items-center gap-6 flex-wrap">
            <p
              className="font-display italic font-normal text-ink text-base lg:text-[1.0625rem] leading-[1.5] max-w-[800px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              That&apos;s the architecture. But a retriever is only as good as the numbers that prove it. <span className="text-red font-bold italic">Turn the page</span> — Part II is where we ran the experiments and read the telemetry.
            </p>

            <Link
              href="#hustle-nyl-2"
              scroll={false}
              className="inline-flex items-center justify-center px-6 h-[44px] bg-ink text-cream font-mono text-[11px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity"
            >
              <span className="text-red">→</span>&nbsp;&nbsp;PART II · THE PROOF
            </Link>
          </div>

        </div>
      </section>

      {/* ============================================================
          SECTION 3 — THE MOVE (placeholder)
          ============================================================ */}
      <section id="the-move" className="scroll-mt-16">
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          <Kicker>SECTION 3 — THE MOVE · placeholder</Kicker>
        </div>
      </section>

      {/* ============================================================
          SECTION 4 — THE NEXT (placeholder)
          ============================================================ */}
      <section id="the-next" className="scroll-mt-16">
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          <Kicker>SECTION 4 — THE NEXT · placeholder</Kicker>
        </div>
      </section>

    </>
  );
}
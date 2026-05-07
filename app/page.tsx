import TagBar from '@/components/TagBar';
import Kicker from '@/components/Kicker';
import Link from 'next/link';
import PhotoCard from '@/components/PhotoCard';
import Image from 'next/image';
import { ModalityCard, DualEncoderAnimation, DynamicCutoffAnimation, OverlapVennAnimation } from '@/components/HustleAnimations';
import { ScannerFace, ScrollFadeIn, PipelineDemo, FlickerNumber } from '@/components/TechMahindraAnimations';
import { TredencePipelineDemo } from '@/components/TredenceAnimations';
import ChooseYourRead from '@/components/ChooseYourRead';
import SectionBreak from '@/components/SectionBreak';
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
              
              <div className="mb-5 lg:mb-7">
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

              {/* CTA button — anchor link to #roots */}
              <Link
                href="#choose-your-read"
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
                caption={"Veer Sanghavi · photographed between two comebacks."}
                captionRule
                priority
              />
            </div>

          </div>
          </div>
        </div>
      </section>

    {/* ============================================================
          SECTION BREAK — Cover → Choose Your Read
          ============================================================ */}
      <SectionBreak label="Reader's Cut" />

      {/* ============================================================
          CHOOSE YOUR READ — between cover and chapters
          ============================================================ */}
      <ChooseYourRead />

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
                
                <div className="mb-4 lg:mb-6">
                  <Kicker>IN ONE LINE</Kicker>
                </div>

                <p
                  className="font-display italic font-normal text-ink text-2xl sm:text-3xl lg:text-[2rem] leading-[1.25] tracking-[-0.005em]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  My brother put a <span className="text-red font-bold">basketball</span> in my hand and a dataset on my screen. I never stopped dribbling either one.
                </p>

                <div className="mt-6 w-[99px] h-[3px] bg-red" aria-hidden="true"></div>
                <p className="font-mono text-[11px] uppercase tracking-[0.03em] text-ink font-medium mt-3">
                  — FOR <span className="text-red">NISHANT</span>
                </p>

              </div>

            </div>

            {/* RIGHT COLUMN — Photo */}
            <div className="lg:col-span-2">
              <PhotoCard
                src="/photos/Nishant-Veer-Kashmir.png"
                alt="Nishant and Veer in Kashmir, around 2010"
                width={480}
                height={640}
                label="CHAPTER 01"
                fig="FIG. 02"
                caption={"NISHANT · VEER · KASHMIR · ~2010"}
              />

              <p
                className="font-display italic font-normal text-ink text-[20px] leading-[1.4] mt-3 max-w-[520px]"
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
        
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">CHAPTER </span><span className="text-red font-medium">01</span></>}
            center={<span className="text-red">Part II · The Sharpening</span>}
            right="Vellore Institute of Technology · 2020–2024"
          />
        </div>

        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          
          <div className="mb-8 lg:mb-10">
            <Kicker>FOUR YEARS OF VELLORE</Kicker>
          </div>

          <p
            className="font-display italic font-normal text-ink text-4xl sm:text-6xl lg:text-[5rem] leading-[1.1] tracking-[-0.02em] max-w-[1400px]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
          >
            Arrived as an 18-year-old with a basketball. Left with a{' '}
            <span className="text-red font-bold">worse jumpshot</span> and a{' '}
            <span className="text-red font-bold">quieter confidence</span>.
          </p>

          <div className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            <div>
              <PhotoCard
                src="/photos/vit%20friends%20sophomore.png"
                alt="VIT friends, sophomore year (2022)"
                width={640}
                height={475}
                label="2022 · SOPHOMORE"
              />
              
              <div className="mt-6 max-w-[640px]">
                <div className="border-t-[1.5px] border-ink"></div>
                <div className="font-mono text-[16px] uppercase tracking-[0.05em] text-red font-medium mt-3">
                  WHO I ARRIVED AS
                </div>
                <p
                  className="font-display italic font-normal text-ink text-2xl leading-[1.35] mt-3"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  An 18-year-old from Pune with a basketball, a laptop, and{' '}
                  <span className="text-red font-bold">no idea</span> what he was doing yet.
                </p>
              </div>
            </div>

            <div>
              <PhotoCard
                src="/photos/vit%20friends%20senior%20year.png"
                alt="VIT friends, senior year (2024)"
                width={640}
                height={475}
                label="2024 · SENIOR"
              />
              
              <div className="mt-6 max-w-[640px]">
                <div className="border-t-[1.5px] border-ink"></div>
                <div className="font-mono text-[16px] uppercase tracking-[0.05em] text-red font-medium mt-3">
                  WHO I LEFT AS
                </div>
                <p
                  className="font-display italic font-normal text-ink text-2xl leading-[1.35] mt-3"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  A builder. <span className="text-red font-bold italic">Still figuring it out</span> — just better at it.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* ============================================================
            FRAME 3 (Vellore B) — The Human Stat Card
            ============================================================ */}
        
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">CHAPTER </span><span className="text-red font-medium">01</span></>}
            center={<span className="text-red">Part II · The Sharpening</span>}
            right="Vellore Institute of Technology · 2020–2024"
          />
        </div>

        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          
          <div className="mb-8 lg:mb-10">
            <Kicker>THE TWO GAINS</Kicker>
          </div>

          <p
            className="font-display italic font-bold text-ink text-3xl sm:text-5xl lg:text-[4rem] leading-[1.1] tracking-[-0.02em] max-w-[1200px]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
          >
            VIT gave me <span className="text-red">two educations</span>.
            <br />
            One in code. One in people.
          </p>

          <div className="mt-12 lg:mt-16 border-t-[1.5px] border-ink"></div>

          <div className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            <div>
              
              <div className="font-mono text-[13px] uppercase tracking-[0.05em] text-red font-bold">
                WHAT I LEARNED
              </div>
              <p
                className="font-display italic font-normal text-soft-ink text-xl lg:text-2xl leading-[1.3] mt-4"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The technical foundation.
              </p>

              <div className="mt-12">
                <div className="font-mono text-[13px] uppercase tracking-[0.05em] text-soft-ink font-medium">
                  SUBJECTS
                </div>
                <p
                  className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.4] tracking-[-0.003em] mt-4"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  <span className="text-red font-bold">Machine Learning</span> · NLP · Computer Vision · Deep Learning · GenAI · Statistics
                </p>
              </div>

              <div className="mt-12">
                <div className="font-mono text-[13px] uppercase tracking-[0.05em] text-soft-ink font-medium">
                  DOMAINS
                </div>
                <p
                  className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.4] tracking-[-0.003em] mt-4"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  <span className="text-red font-bold">Clinical NLP</span> · Synthetic Media Detection · Multimodal Retrieval · Computer Vision
                </p>
              </div>

              <div className="mt-12">
                <div className="font-mono text-[13px] uppercase tracking-[0.05em] text-soft-ink font-medium">
                  STACK
                </div>
                <p
                  className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.4] tracking-[-0.003em] mt-4"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Python · SQL · <span className="text-red font-bold">scikit-learn</span> · XGBoost · PyTorch · TensorFlow · OpenCV · LangChain · LangGraph · FAISS · Transformers (Hugging Face) · NLTK · spaCy
                </p>
              </div>

              <div className="mt-12">
                <div className="font-mono text-[13px] uppercase tracking-[0.05em] text-soft-ink font-medium">
                  SHIPPED
                </div>
                <p
                  className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.4] tracking-[-0.003em] mt-4"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  
                  <a  href="#research-shelf"
                    className="text-red font-bold underline decoration-red/40 underline-offset-4 hover:decoration-red transition-colors"
                  >
                    3 research papers
                  </a>
                  {' '}· 2 internships ·{' '}
                  
                  <a  href="REPLACE_WITH_GITHUB_URL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink hover:text-red transition-colors"
                  >
                    1 RAG chatbot before the hype
                  </a>
                </p>
              </div>

            </div>

            <div>
              
              <div className="font-mono text-[12px] uppercase tracking-[0.035em] text-red font-bold">
                WHAT I BECAME
              </div>
              <p
                className="font-display italic font-normal text-soft-ink text-lg lg:text-xl leading-[1.1] mt-3"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The human foundation.
              </p>

              <div className="mt-10 max-w-[560px] bg-ink shadow-[12px_12px_0_#C8102E] p-6 lg:p-7">
                
                <div className="flex justify-between items-center">
                  <div className="font-mono text-[10px] uppercase tracking-[0.025em] text-cream font-medium">
                    EST. 2020 · VIT
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.025em] text-cream font-medium">
                    #64 · INDIA EDITION
                  </div>
                </div>

                <div className="mt-4 border-t border-cream"></div>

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

                  <div className="flex justify-between items-center py-3 border-b border-cream/60">
                    <div className="font-mono text-[11px] uppercase tracking-[0.025em] text-cream font-medium">
                      LIVERPOOL MATCHES WATCHED
                    </div>
                    <div
                      className="font-display italic font-normal text-cream text-xl lg:text-[1.375rem] leading-none"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      each one
                    </div>
                  </div>

                </div>

                <p
                  className="font-display italic font-normal text-cream text-[17px] leading-[1.45] mt-4"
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
        
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">CHAPTER </span><span className="text-red font-medium">01</span></>}
            center={<span className="text-red">Part III · The Closing</span>}
            right="Vellore Institute of Technology · 2020–2024"
          />
        </div>

        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          
          <div className="mb-8 lg:mb-10">
            <Kicker>THE RECEIPTS · IN ORDER</Kicker>
          </div>

          <p
            className="font-display italic font-bold text-ink text-3xl sm:text-5xl lg:text-[4rem] leading-[1.1] tracking-[-0.02em] max-w-[1200px]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
          >
            Four years. <span className="text-red">Four milestones.</span>
          </p>

          <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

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
              <p className="font-body text-soft-ink text-[16px] leading-[1.5] mt-3">
                Computer Science, wide-eyed. First loss function that actually trained.
              </p>
            </div>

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
              <p className="font-body text-soft-ink text-[16px] leading-[1.5] mt-3">
                Built a <span className="text-red font-bold italic">clinical NLP classifier</span>.
              </p>
            </div>

            <div>
              <div
                className="font-display italic font-black text-red text-5xl lg:text-[4rem] leading-none tracking-[-0.02em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                23
              </div>
              <div className="mt-4 border-t-[1.5px] border-ink"></div>
              <h4 className="font-display font-semibold text-ink text-lg lg:text-xl leading-tight mt-4 tracking-[-0.003em]">
              <a  href="#research-shelf"
                    className="hover:text-red transition-colors no-underline"
                  >
                    Three Papers Published
                  </a>
              </h4>
              <p className="font-body text-soft-ink text-[16px] leading-[1.5] mt-3">
                Clinical text classification, Drowsiness detection, Facial clustering — <span className="text-red font-bold italic">three in a year</span>.
              </p>
            </div>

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
              <p className="font-body text-soft-ink text-[16px] leading-[1.5] mt-3">
                <span className="text-red font-bold italic">Deepfake detection</span>. Real images vs. AI-generated.
              </p>
            </div>

          </div>

          <div className="mt-20 lg:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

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
                  
                  <Link
                    href="#hustle"
                    scroll={false}
                    className="ml-20 inline-flex items-center justify-center px-5 h-[46px] bg-ink text-cream font-mono text-[13px] uppercase tracking-[0.03em] font-medium hover:opacity-90 transition-opacity"
                  >
                    <span className="text-red">02 →</span>&nbsp;<span>THE HUSTLE</span>
                  </Link>
                </div>
              </div>

            </div>

            <div>
              <PhotoCard
                src="/photos/veer%20rashi%20nandhu.png"
                alt="Veer with two friends from VIT, class of 2024"
                width={540}
                height={405}
              />

              <div className="mt-6 max-w-[540px]">
                <div className="font-mono text-[15px] uppercase tracking-[0.025em] text-ink font-medium">
                  VELLORE · CLASS OF &apos;24 · THREE OF US
                </div>
                <p
                  className="font-display italic font-normal text-ink text-xl leading-[1.5] mt-3"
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
        
        <div className="px-6 sm:px-10 lg:px-16">
          <TagBar
            left={<><span className="text-ink">CHAPTER </span><span className="text-red font-medium">02</span></>}
            center={<span className="text-red">The Internship Years</span>}
            right="Bangalore · Pune · NYC · 2022–2025"
          />
        </div>

        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">

          <div className="mb-8 lg:mb-10">
            <Kicker>WHERE IT GOT REAL</Kicker>
          </div>

          {/* Headline composition: 02 + Hustle / & receipts */}
          <div className="relative">
            <div className="flex items-start gap-4 lg:gap-8">
              <span 
                className="font-display italic font-black text-red text-[7.5rem] sm:text-[11rem] lg:text-[10rem] leading-[0.85] tracking-[-0.05em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                02
              </span>
              <span 
                className="font-display italic font-black text-ink text-[3.75rem] sm:text-[5.75rem] lg:text-[6.25rem] leading-[1] tracking-[-0.03em] mt-2 lg:mt-4"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                Hustle
              </span>
            </div>
            
            <div className="ml-[8rem] lg:ml-[13rem] mt-2 lg:mt-3">
              <div className="w-[50px] lg:w-[60px] h-[3px] lg:h-[3.5px] bg-red mb-2 lg:mb-3" aria-hidden="true"></div>
              <span 
                className="font-display italic font-black text-ink text-[3.75rem] sm:text-[5.75rem] lg:text-[6.25rem] leading-[1] tracking-[-0.03em]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
              >
                &amp; receipts
              </span>
            </div>
          </div>

          {/* THE SCOREBOARD — dark panel */}
          <div className="mt-12 lg:mt-16 bg-ink shadow-[12px_12px_0_#C8102E] p-6 lg:p-8">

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

            <div className="mt-5 lg:mt-6 border-t border-cream"></div>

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

                <div className="mt-5 border-t border-cream/60"></div>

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
                    90%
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

            <div className="mt-6 lg:mt-8 border-t border-cream"></div>

            <div className="mt-3 flex justify-between items-center gap-4 flex-wrap">
              <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-cream font-medium">
                <span className="text-red">Total Output</span>&nbsp;&nbsp;2 Papers · 1 Bravo Award · 1 Retriever in Prod
              </p>
              <p className="font-mono italic text-[10px] uppercase tracking-[0.02em] text-cream font-normal">
                — V. SANGHAVI, BOX SCORE
              </p>
            </div>

          </div>

          {/* Bottom transition */}
          <div className="mt-12 lg:mt-16 flex justify-between items-center gap-6 flex-wrap">
            <p
              className="font-display italic font-normal text-soft-ink text-xl lg:text-2xl leading-[1.5] max-w-[700px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              Each one earned its own page. <span className="text-red font-bold italic">Turn the page</span> for the long reads.
            </p>
            
            <Link
              href="#hustle-nyl"
              scroll={false}
              className="inline-flex items-center justify-center px-6 h-[50px] bg-ink text-cream font-mono text-[10px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity"
            >
              <span className="text-red">↓</span>&nbsp;&nbsp;SCROLL FOR THE LONG READS
            </Link>
          </div>

        </div>

       {/* ============================================================
            HUSTLE FRAME — NY Life · The Retrieval Engine
            (replaces previous NYL Pt I + Pt II)
            ============================================================ */}
        
        <div id="hustle-nyl" className="scroll-mt-16"></div>

        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">Feature </span><span className="text-red font-medium">01</span><span className="text-ink"> of 03</span></>}
            center={<span className="text-red">THE FIRST LONG READ</span>}
            right="NYC · SUMMER 2025"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16 max-w-[1400px] mx-auto space-y-24 lg:space-y-32">

          {/* HERO */}
          <section>
            <div className="mb-10 lg:mb-12 flex items-center gap-4 flex-wrap">
              <div className="w-[40px] h-[2px] bg-red" />
              <span className="font-mono text-base lg:text-lg uppercase tracking-[0.15em] text-ink font-bold">
                New York Life
              </span>
              <span className="font-mono text-base lg:text-lg text-red font-bold">·</span>
              <span className="font-mono text-base lg:text-lg uppercase tracking-[0.15em] text-red font-bold">
                The Retrieval Engine
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-8">
                <h2
                  className="font-display italic font-bold text-ink text-6xl sm:text-8xl lg:text-[7rem] leading-[1.05] tracking-[-0.02em]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                >
                  Teaching a retriever to <span className="text-red italic">see</span> and <span className="text-red italic">read</span> at the same time.
                </h2>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-end border-l-[1.5px] border-ink pl-6 py-2">
                <p
                  className="font-display italic font-normal text-soft-ink text-xl lg:text-2xl leading-[1.5] mb-6"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  <span className="font-bold not-italic text-ink">The TL;DR:</span> Insurance PDFs are messy. Standard AI fails because it only reads text, ignoring layout. Vision AI fails because it doesn&apos;t deeply understand words.
                </p>
                <p className="font-mono text-[15px] text-red uppercase font-bold tracking-widest">
                  The Solution ↓
                </p>
              </div>
            </div>
          </section>

          {/* FIG. 01 — THE MODALITY GAP */}
          <section className="border-[1.5px] border-ink bg-cream p-8 md:p-12 relative shadow-[8px_8px_0_#1A1410]">
            <div className="absolute top-0 right-0 bg-ink text-cream font-mono text-[10px] px-3 py-1 uppercase tracking-widest">
              Fig. 01 · The Modality Gap
            </div>

            <h3
              className="font-display italic font-bold text-ink text-2xl lg:text-3xl mb-10 lg:mb-12 tracking-[-0.005em]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              The Messy Reality of PDFs
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              <ModalityCard
                title="Text-Only Retrieval"
                subtitle="Standard Embeddings"
                icon="text"
                problem="Misses Layout & Meaning"
                description="Destroys spatial semantics like multi-column layouts, tables, and stamps."
                accent="ink"
              />
              <ModalityCard
                title="Vision-Only Retrieval"
                subtitle="Image Embeddings"
                icon="vision"
                problem="Misses Semantic Depth"
                description="Fails to understand the dense semantic meaning and domain-specific jargon."
                accent="red"
              />
            </div>

            <div className="mt-10 lg:mt-12 pt-6 lg:pt-8 border-t border-dashed border-ink/30 text-center">
              <p
                className="font-display italic text-lg lg:text-xl text-red"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                &ldquo;No single modality can fully understand these documents.&rdquo;
              </p>
            </div>
          </section>

          {/* THE DUAL-ENCODER SYSTEM */}
          <section>
            <div className="flex items-center gap-4 mb-10 lg:mb-12">
              <div className="w-12 h-[1.5px] bg-ink" />
              <h3
                className="font-display italic font-bold text-ink text-2xl lg:text-3xl tracking-[-0.005em]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The Dual-Encoder System
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 space-y-6">
                <p
                  className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.5]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Instead of choosing one approach, we built a <span className="font-bold not-italic text-ink">parallel dual-encoder system</span>. Both encoders process the document simultaneously, and then <span className="font-bold not-italic text-red">their final similarity scores are fused together</span>.
                </p>

                {/* Interpolation Fusion box */}
                <div className="bg-ink text-cream p-8 shadow-[6px_6px_0_#C8102E]">
                  <h4 className="font-mono text-base uppercase tracking-widest text-red mb-5 font-bold">
                    The Interpolation Fusion
                  </h4>
                  <div
                    className="font-display italic text-3xl mb-3 text-center"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    Final Score =
                  </div>
                  <div className="font-mono text-lg text-center bg-cream/10 py-4">
                    α · sim_vis + (1 − α) · sim_txt
                  </div>
                  <p className="text-base mt-5 text-cream/70 text-center leading-relaxed font-mono">
                    The interpolation weight (α) is tuned via grid search per document type.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <DualEncoderAnimation />
              </div>
            </div>
          </section>

          {/* SIDE-BY-SIDE: SCORE-DROP GATE + COMPLEMENTARY FIT */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Score-Drop Gate (light card) */}
            <div className="border-[1.5px] border-ink p-10 md:p-12 relative bg-cream">
              <div className="absolute -top-3 left-8 bg-beige px-2 font-mono text-[14px] uppercase tracking-widest font-bold text-red">
                Optimization
              </div>
              <h3
                className="font-display italic font-bold text-ink text-4xl mb-6 tracking-[-0.005em]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The Score-Drop Gate
              </h3>
              <p
                className="font-display italic text-ink text-lg lg:text-xl leading-[1.55] mb-9"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Instead of a fixed Top-K (which passes noise to the LLM), we detect the largest drop between ranked pages and dynamically cut the rest. <span className="text-red font-bold">Fewer pages, faster latency.</span>
              </p>
              <DynamicCutoffAnimation />
            </div>

           {/* Complementary Fit (dark card) */}
            <div className="border-[1.5px] border-ink p-10 md:p-12 bg-ink text-cream shadow-[8px_8px_0_#C8102E] relative">
              <div className="absolute -top-3 left-8 bg-ink px-2 font-mono text-[14px] uppercase tracking-widest font-bold text-red">
                Key Insight
              </div>
              <h3
                className="font-display italic font-bold text-cream text-4xl mb-6 tracking-[-0.005em]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The Complementary Fit
              </h3>
              <p
                className="font-display italic text-cream/80 text-lg lg:text-xl leading-[1.55] mb-12"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Even when both models had similar accuracy, they retrieved completely different pages. <span className="text-red font-bold">ColQwen caught layout, Titan caught semantics.</span>
              </p>
              <OverlapVennAnimation />
            </div>
          </section>

          {/* THE FINAL LINE — dark card, matches Figma spec */}
          <section>
            <div className="bg-ink text-cream shadow-[12px_12px_0_#C8102E] relative">

              {/* Top metadata strip */}
              <div className="border-b-[1.5px] border-cream/15 px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
                <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                  FIG. 04 · The Final Line
                </div>
                <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                  Head-to-Head · Production Config
                </div>
                <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-red">
                  α = 0.5 · Signed Off Aug 2025
                </div>
              </div>

              {/* Big numeral + headline + meta on the right */}
              <div className="px-8 lg:px-12 pt-10 pb-8 flex flex-wrap items-start justify-between gap-8">
                <div className="flex items-start gap-6">
                  <div
                    className="font-display italic font-black text-red text-6xl lg:text-7xl leading-none tracking-[-0.04em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    03
                  </div>
                  <h3
                    className="font-display italic font-black text-cream text-4xl lg:text-5xl leading-[1.05] tracking-[-0.02em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    The <span className="text-red">hybrid</span><br />opens the gap.
                  </h3>
                </div>

                <div className="text-right">
                  <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                    Full Eval Set
                  </div>
                  <div className="font-mono text-[12px] uppercase tracking-widest font-bold text-red mt-1">
                    3 Models · 3 Metrics
                  </div>
                </div>
              </div>

              {/* Data table */}
              <div className="px-8 lg:px-12 pb-10">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-cream/20">
                      <th className="py-3 pr-4 font-mono text-[12px] uppercase tracking-widest font-bold text-red">
                        Model
                      </th>
                      <th className="py-3 px-4 text-right font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                        Recall@20
                      </th>
                      <th className="py-3 px-4 text-right font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                        Recall@30
                      </th>
                      <th className="py-3 pl-4 text-right font-mono text-[12px] uppercase tracking-widest font-bold text-cream">
                        Latency
                      </th>
                    </tr>
                  </thead>
                  <tbody>

                    {/* ColQwen row */}
                    <tr className="border-b border-dashed border-cream/15">
                      <td className="py-5 pr-4 align-top">
                        <div
                          className="font-display italic font-bold text-cream text-2xl lg:text-3xl leading-tight"
                          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                        >
                          ColQwen
                        </div>
                        <div className="font-mono text-[11px] uppercase tracking-widest font-medium text-cream/60 mt-1">
                          Vision Only
                        </div>
                      </td>
                      <td className="py-5 px-4 text-right">
                        <span
                          className="font-display italic font-bold text-cream text-3xl lg:text-4xl"
                          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                        >
                          77%
                        </span>
                      </td>
                      <td className="py-5 px-4 text-right">
                        <span
                          className="font-display italic font-bold text-cream text-3xl lg:text-4xl"
                          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                        >
                          81%
                        </span>
                      </td>
                      <td className="py-5 pl-4 text-right">
                        <span className="font-mono text-cream/40 text-xl">—</span>
                      </td>
                    </tr>

                    {/* Titan V2 row */}
                    <tr className="border-b border-dashed border-cream/15">
                      <td className="py-5 pr-4 align-top">
                        <div
                          className="font-display italic font-bold text-cream text-2xl lg:text-3xl leading-tight"
                          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                        >
                          Titan V2
                        </div>
                        <div className="font-mono text-[11px] uppercase tracking-widest font-medium text-cream/60 mt-1">
                          Text Only
                        </div>
                      </td>
                      <td className="py-5 px-4 text-right">
                        <span
                          className="font-display italic font-bold text-cream text-3xl lg:text-4xl"
                          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                        >
                          79%
                        </span>
                      </td>
                      <td className="py-5 px-4 text-right">
                        <span
                          className="font-display italic font-bold text-cream text-3xl lg:text-4xl"
                          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                        >
                          82%
                        </span>
                      </td>
                      <td className="py-5 pl-4 text-right">
                        <span className="font-mono text-[12px] uppercase tracking-widest font-bold text-cream/50">
                          Baseline
                        </span>
                      </td>
                    </tr>

                    {/* Hybrid row — highlighted with red 15% bg */}
                    <tr className="relative" style={{ backgroundColor: 'rgba(200, 16, 46, 0.15)' }}>
                      <td className="py-5 pr-4 align-top">
                        <div
                          className="font-display italic font-bold text-red text-2xl lg:text-3xl leading-tight"
                          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                        >
                          → Hybrid
                        </div>
                        <div className="font-mono text-[11px] uppercase tracking-widest font-medium text-red mt-1">
                          α = 0.5 · Interpolated
                        </div>
                      </td>
                      <td className="py-5 px-4 text-right">
                        <span
                          className="font-display italic font-bold text-red text-3xl lg:text-4xl"
                          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                        >
                          82%
                        </span>
                        <span className="font-mono text-[11px] font-medium text-red ml-1 align-top">+3</span>
                      </td>
                      <td className="py-5 px-4 text-right">
                        <span
                          className="font-display italic font-bold text-red text-3xl lg:text-4xl"
                          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                        >
                          88%
                        </span>
                        <span className="font-mono text-[11px] font-medium text-red ml-1 align-top">+6</span>
                      </td>
                      <td className="py-5 pl-4 text-right">
                        <span
                          className="font-display italic font-bold text-red text-2xl lg:text-3xl"
                          style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                        >
                          -800ms
                        </span>
                        <span className="font-mono text-[11px] font-medium text-red ml-1 align-top">-20%</span>
                      </td>
                    </tr>

                  </tbody>
                </table>
              </div>

            </div>

            {/* 3 checkmark pills — dark theme */}
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <span className="px-7 py-4 border-[1.5px] border-ink text-[15px] font-mono uppercase font-bold bg-ink text-cream tracking-widest">
                <span className="text-red mr-2">✓</span>Reduced Hallucinations
              </span>
              <span className="px-7 py-4 border-[1.5px] border-ink text-[15px] font-mono uppercase font-bold bg-ink text-cream tracking-widest">
                <span className="text-red mr-2">✓</span>Fewer Retrieved Pages
              </span>
              <span className="px-7 py-4 border-[1.5px] border-ink text-[15px] font-mono uppercase font-bold bg-ink text-cream tracking-widest">
                <span className="text-red mr-2">✓</span>Better LLM Grounding
              </span>
            </div>
          </section>

          {/* SECTION BREAK — NYL → Tech Mahindra */}
          <SectionBreak label="Part II · Tech Mahindra" />

        </div>

        {/* ============================================================
            HUSTLE FRAME — Tech Mahindra · Part I · The Insight
            ============================================================ */}
        
        <div id="hustle-tm-1" className="scroll-mt-16"></div>

        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">Feature </span><span className="text-red font-medium">02</span><span className="text-ink"> of 03</span></>}
            center={<span className="text-red">THE BREAKTHROUGH</span>}
            right="MAKERS LAB · PUNE 2024"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16 max-w-[1400px] mx-auto">

          {/* HERO ROW: Headline left + Interactive A/B faces right */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-16">

            {/* Left: prominent attribution + headline + lead */}
            <div className="w-full lg:w-1/2">
              <ScrollFadeIn>
                <div className="mb-10 lg:mb-12 flex items-center gap-4 flex-wrap">
                  <div className="w-[40px] h-[2px] bg-red" />
                  <span className="font-mono text-base lg:text-lg uppercase tracking-[0.15em] text-ink font-bold">
                    Tech Mahindra
                  </span>
                  <span className="font-mono text-base lg:text-lg text-red font-bold">·</span>
                  <span className="font-mono text-base lg:text-lg uppercase tracking-[0.15em] text-red font-bold">
                    Part I · The Insight
                  </span>
                </div>

                <h2
                  className="font-display italic font-black text-ink text-6xl sm:text-7xl lg:text-[7rem] leading-[0.9] tracking-[-0.03em] mb-10"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                >
                  Which one is<br />
                  <span className="text-red">real?</span>
                </h2>

                <p
                  className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.5] max-w-[640px]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Two faces. One is a real person; one was generated by StyleGAN2. <span className="font-bold not-italic">I had to look up my own dataset to be sure.</span> That&apos;s the problem worth solving — and the one <span className="font-bold not-italic text-red">I trained a model to answer in under a second.</span>
                </p>
              </ScrollFadeIn>
            </div>

            {/* Right: Interactive A/B scanner faces */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end gap-8 lg:gap-12 lg:pr-4">
              <ScannerFace
                src="/photos/tm-face-a.png"
                alt="Face A — hover to reveal"
                label="A"
                isReal={false}
                delay={0}
              />
              <div className="mt-8 lg:mt-12">
                <ScannerFace
                  src="/photos/tm-face-b.png"
                  alt="Face B — hover to reveal"
                  label="B"
                  isReal={true}
                  delay={0.2}
                />
              </div>
            </div>

          </div>

          {/* THE REVEAL — left-bordered text block */}
          <div className="mt-20 lg:mt-32 max-w-3xl">
            <ScrollFadeIn>
              <div className="border-l-[3px] border-red pl-7 ml-2 lg:ml-16">
                <p className="font-mono text-[13px] uppercase tracking-widest text-red font-extrabold mb-4">
                  THE REVEAL
                </p>
                <h3
                  className="font-display italic font-black text-ink text-3xl lg:text-4xl mb-5 tracking-[-0.005em]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Both look real. Only one <span className="text-red">IS real.</span>
                </h3>
                <p className="font-body text-ink text-lg leading-[1.6]">
                  Direct image analysis can&apos;t catch sophisticated GANs. So we built a forensic detector that doesn&apos;t look AT the face — it measures how the face behaves inside the generator&apos;s own latent space.
                </p>
              </div>
            </ScrollFadeIn>
          </div>

          {/* FIG. 01 · THE SIGNATURE */}
          <div className="mt-24 lg:mt-32">
            <ScrollFadeIn>
              <div className="border-[1.5px] border-ink bg-cream/60 backdrop-blur-md relative">

                {/* Header line */}
                <div className="border-b-[1.5px] border-ink py-2 px-4 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                  <div className="font-mono text-[12px] uppercase tracking-widest font-extrabold text-ink">
                    FIG. 01 · THE SIGNATURE
                  </div>
                  <div className="font-mono text-[12px] uppercase tracking-widest font-medium text-ink/60 hidden md:block">
                    STYLEGAN2 INVERSION · REGENERATION PAIRS
                  </div>
                  <div className="font-mono text-[12px] uppercase tracking-widest font-medium text-red">
                    THIS IS THE WHOLE TRICK
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-col xl:flex-row">

                  {/* Left column: 01 / TRICK + body + pull quote */}
                  <div className="w-full xl:w-[40%] p-6 md:p-10 xl:border-r-[1.5px] border-ink border-dashed flex flex-col justify-between">
                    <div>
                      <h3
                        className="font-display italic font-black text-red text-[6.5rem] lg:text-[7.5rem] leading-[0.8] mb-3 tracking-[-0.03em]"
                        style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                      >
                        01
                      </h3>
                      <div className="font-mono text-[12px] uppercase tracking-widest font-extrabold text-red mb-7">
                        THE TRICK
                      </div>

                      <h4
                        className="font-display italic font-black text-ink text-4xl lg:text-5xl mb-7 leading-tight tracking-[-0.005em]"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        The generator gives <span className="text-red">itself</span> away.
                      </h4>

                      <p
                        className="font-display italic font-normal text-ink text-lg lg:text-xl leading-[1.55] mb-8"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        StyleGAN2 can do the reverse of what it&apos;s famous for: take any image, invert it back to a latent vector, then regenerate. <span className="font-bold not-italic">Fakes come back almost identical</span> — they live inside the generator&apos;s native world. Real photos <span className="font-bold not-italic text-red">don&apos;t come back the same.</span> They drift. They distort. And that drift is measurable.
                      </p>
                    </div>

                    <div className="mt-8 bg-red/10 border-l-[3px] border-red p-6">
                      <p
                        className="font-display italic font-normal text-ink text-lg leading-[1.55]"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        If a generator can reconstruct you cleanly, <span className="font-bold not-italic text-red">you&apos;re one of its own.</span> If it can&apos;t, you&apos;re real.
                      </p>
                    </div>
                  </div>

                  {/* Right column: two image pairs */}
                  <div className="w-full xl:w-[60%] p-6 md:p-10">

                    <div className="flex flex-col md:flex-row gap-8 lg:gap-12 w-full justify-between items-start relative">

                      {/* Pair 1: AI-Generated */}
                      <div className="flex flex-col w-full md:w-[45%]">
                        <div className="flex items-center gap-4 mb-7">
                          <div className="w-8 h-[1.5px] bg-red"></div>
                          <span className="font-mono text-[12px] text-red font-medium uppercase tracking-widest">
                            AI-GENERATED · A PAIR
                          </span>
                        </div>

                        <div className="flex gap-4">
                          <div className="relative group overflow-hidden w-1/2 aspect-[3/4] border border-ink/20">
                            <Image
                              src="/photos/tm-ai-input.png"
                              alt="AI-generated face — input"
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-700"
                              sizes="(max-width: 768px) 50vw, 200px"
                            />
                            <div className="absolute bottom-2 left-0 w-full text-center">
                              <span className="font-mono text-[11px] text-cream font-extrabold uppercase tracking-widest" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))' }}>
                                INPUT (AI)
                              </span>
                            </div>
                          </div>
                          <div className="relative group overflow-hidden w-1/2 aspect-[3/4] border border-ink/20">
                            <Image
                              src="/photos/tm-ai-regen.png"
                              alt="AI-generated face — regenerated"
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-700"
                              sizes="(max-width: 768px) 50vw, 200px"
                            />
                            <div className="absolute bottom-2 left-0 w-full text-center">
                              <span className="font-mono text-[11px] text-cream font-extrabold uppercase tracking-widest" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))' }}>
                                REGEN (AI)
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-7 pt-7 border-t border-ink/20 border-dashed">
                          <p className="font-body text-ink text-base lg:text-lg leading-[1.55]">
                            <span className="font-bold">Nearly identical.</span> Low Euclidean distance, high cosine similarity — <span className="italic text-red">the tell for a fake.</span>
                          </p>
                        </div>
                      </div>

                      {/* Center divider */}
                      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 border-l border-ink/20 border-dashed -translate-x-1/2"></div>

                      {/* Pair 2: Real Photo */}
                      <div className="flex flex-col w-full md:w-[45%]">
                        <div className="flex items-center gap-4 mb-7">
                          <div className="w-8 h-[1.5px] bg-ink"></div>
                          <span className="font-mono text-[12px] text-ink/60 font-medium uppercase tracking-widest">
                            REAL PHOTO · A PAIR
                          </span>
                        </div>

                        <div className="flex gap-4">
                          <div className="relative group overflow-hidden w-1/2 aspect-[3/4] border border-ink/20">
                            <Image
                              src="/photos/tm-real-input.png"
                              alt="Real face — input"
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-700"
                              sizes="(max-width: 768px) 50vw, 200px"
                            />
                            <div className="absolute bottom-2 left-0 w-full text-center">
                              <span className="font-mono text-[11px] text-cream font-extrabold uppercase tracking-widest" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))' }}>
                                INPUT (REAL)
                              </span>
                            </div>
                          </div>
                          <div className="relative group overflow-hidden w-1/2 aspect-[3/4] border border-ink/20">
                            <Image
                              src="/photos/tm-real-regen.png"
                              alt="Real face — regenerated (distorted)"
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-700"
                              sizes="(max-width: 768px) 50vw, 200px"
                            />
                            <div className="absolute bottom-2 left-0 w-full text-center">
                              <span className="font-mono text-[11px] text-cream font-extrabold uppercase tracking-widest" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))' }}>
                                REGEN (REAL)
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-7 pt-7 border-t border-ink/20 border-dashed">
                          <p className="font-body text-ink text-base lg:text-lg leading-[1.55]">
                            <span className="font-bold">Visibly different.</span> The generator distorts what it wasn&apos;t trained to produce — and that&apos;s the signature.
                          </p>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            </ScrollFadeIn>
          </div>

        </div>

        {/* ============================================================
            HUSTLE FRAME — Tech Mahindra · Part II (merged into Part I flow)
            ============================================================ */}
        
        <div id="hustle-tm-2" className="scroll-mt-16"></div>

        {/* Main content (continues from Part I — no TagBar, no separator) */}
        <div className="px-6 sm:px-10 lg:px-16 pt-20 lg:pt-28 pb-12 lg:pb-16 max-w-[1400px] mx-auto">

          {/* TWO-COLUMN ROW: Metrics block (2/3 left) + Lead line (1/3 right) */}
          <div className="mb-20 lg:mb-28 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">

            {/* LEFT 2/3 — Metrics block (with two red rules) */}
            <div className="lg:col-span-2">
              <ScrollFadeIn>
                <div className="border-t border-b border-red py-10">
                  <h3
                    className="font-display italic font-black text-ink text-3xl lg:text-4xl leading-[1.25] mb-8 tracking-[-0.005em]"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    We measured <span className="text-red">seven image similarity metrics</span>. Two of them mattered the most.
                  </h3>

                  <div className="flex flex-col gap-3 font-mono text-[14px] uppercase tracking-[0.15em] text-ink">
                    <div className="flex items-baseline gap-4">
                      <span className="text-red font-bold w-24">PRIMARY ·</span>
                      <span className="font-medium">Euclidean Distance</span>
                    </div>
                    <div className="flex items-baseline gap-4">
                      <span className="text-red font-bold w-24">SUPPORT ·</span>
                      <span className="font-medium">CLIP Cosine Sim.</span>
                    </div>
                    <div className="mt-5 pt-5 border-t border-ink/15 text-ink/40 text-[12px] tracking-[0.2em] font-medium">
                      OTHER · MSE · PERCEPTUAL · SSIM · PSNR · SIFT
                    </div>
                  </div>
                </div>
              </ScrollFadeIn>
            </div>

            {/* RIGHT 1/3 — Lead line */}
            <div className="lg:col-span-1">
              <ScrollFadeIn>
                <p
                  className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.45] tracking-[-0.003em]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  This is the pipeline that ran it — <span className="font-bold not-italic text-red">10,000 paired images</span>, a short list of features that mattered, and a result that worked cleanly on the problem we defined.
                </p>
              </ScrollFadeIn>
            </div>

          </div>

          {/* FIG. 02 — THE PIPELINE (interactive demo) */}
          <div className="mb-24 lg:mb-32">
            <ScrollFadeIn>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-3">
                <div className="font-mono text-[15px] uppercase tracking-widest font-bold text-ink">
                  FIG. 02 · THE PIPELINE
                </div>
                <div className="font-mono text-[15px] uppercase tracking-widest text-red">
                  10,000 IMAGE PAIRS · LIVE DEMO
                </div>
              </div>

              <PipelineDemo />
            </ScrollFadeIn>
          </div>

          {/* FIG. 04 — THE FINAL LINE (3 cols: result · limits · credit) */}
          <div className="mb-20 lg:mb-32">
            <ScrollFadeIn>
              <div className="bg-ink text-cream border-[1.5px] border-ink shadow-[12px_12px_0_#C8102E] relative">
                
                {/* Top header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-8 md:px-12 py-5 border-b-[1.5px] border-cream/20 font-mono text-[9px] tracking-widest uppercase gap-4">
                  <div className="flex gap-6">
                    <span className="text-cream font-bold">FIG. 04 · THE FINAL LINE</span>
                    <span className="text-cream/50 hidden sm:block">RESULT · LIMITS · CREDIT</span>
                  </div>
                  <div className="text-red font-bold">WHITEPAPER · MAKERS LAB, 2024</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12">

                  {/* Col 1 — RESULT */}
                  <div className="md:col-span-5 flex flex-col justify-between p-8 md:p-12 border-b-[1.5px] md:border-b-0 md:border-r-[1.5px] border-cream/20">
                    <div>
                      <div className="font-mono text-red text-[10px] tracking-widest uppercase font-bold mb-6">
                        WHAT WE MEASURED
                      </div>
                      <div className="mb-8">
                        <FlickerNumber />
                        <div className="font-mono text-[12px] text-cream/50 tracking-widest mt-2 uppercase font-bold">
                          ± 0.10% Variance
                        </div>
                      </div>
                    </div>
                    <p className="font-body text-[16px] leading-[1.6] text-cream/80 font-light">
                      <strong className="text-cream font-medium">10-fold cross-validation</strong> on the 10,000-image paired set. The signal was consistent, not a fluke of one split.
                    </p>
                  </div>

                  {/* Col 2 — LIMITS */}
                  <div className="md:col-span-4 flex flex-col justify-between p-8 md:p-12 border-b-[1.5px] md:border-b-0 md:border-r-[1.5px] border-cream/20">
                    <div>
                      <div className="font-mono text-red text-[10px] tracking-widest uppercase font-bold mb-6">
                        WHAT WE DIDN&apos;T
                      </div>
                      <h3
                        className="font-display text-3xl lg:text-4xl font-black italic leading-[1] text-cream mb-2 tracking-tight uppercase"
                        style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                      >
                        One generator.<br />
                        <span className="text-red">One distribution.</span>
                      </h3>
                    </div>
                    <p className="font-body text-[16px] leading-[1.6] mt-8 text-cream/80 font-light">
                      The system learned to spot <strong className="text-cream font-medium">StyleGAN2</strong>. <span className="text-red font-medium">Future work:</span> parallel pipelines for BigGAN, CycleGAN, SAGAN.
                    </p>
                  </div>

                  {/* Col 3 — CREDIT */}
                  <div className="md:col-span-3 flex flex-col justify-between p-8 md:p-12">
                    <div>
                      <div className="font-mono text-red text-[10px] tracking-widest uppercase font-bold mb-6">
                        CREDIT WHERE IT&apos;S DUE
                      </div>
                      <div className="flex flex-col gap-3 mb-6">
                        <a
                          href="#"
                          className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-3 hover:bg-cream hover:text-red transition-colors font-bold text-center"
                        >
                          WHITEPAPER PDF
                        </a>
                        <div className="inline-flex items-center justify-center border-[1.5px] border-cream/20 text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-3 font-bold text-center">
                          BRAVO AWARD
                        </div>
                      </div>
                    </div>
                    <p className="font-body text-[14px] leading-[1.6] mt-8 text-cream/60 font-light">
                      Guidance: <strong className="text-cream font-medium">Nikhil Malhotra</strong> &amp; <strong className="text-cream font-medium">Amit Dubey</strong>. Makers Lab, Tech Mahindra.
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-cream/40 mt-3">
                      Co-authored with Rashi Solanki.
                    </p>
                  </div>

                </div>
              </div>
            </ScrollFadeIn>
          </div>

          {/* CLOSING TRANSITION (Tech Mahindra → Tredence) */}
          <div className="flex justify-between items-center gap-8 flex-wrap">
            <p
              className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.45] max-w-[1000px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              That&apos;s the Tech Mahindra case. One more step back — <span className="text-red font-bold italic">Tredence · 2022</span> · the first dataset, the first team, the first time any of this felt real.
            </p>

            <Link
              href="#hustle-tredence"
              scroll={false}
              className="inline-flex items-center justify-center px-8 h-[56px] bg-ink text-cream font-mono text-[14px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity"
            >
              <span className="text-red">→</span>&nbsp;&nbsp;FEATURE 03 · TREDENCE
            </Link>
          </div>

        </div>

        {/* SECTION BREAK — Tech Mahindra → Tredence */}
        <SectionBreak label="Feature 03 · Tredence" />

        {/* ============================================================
            HUSTLE FRAME — Tredence · The First Shot
            ============================================================ */}
        
        <div id="hustle-tredence" className="scroll-mt-16"></div>

        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">Feature </span><span className="text-red font-medium">03</span><span className="text-ink"> of 03</span></>}
            center={<span className="text-red">CLINICAL NLP · THE FIRST REAL DATASET</span>}
            right="REMOTE · 2022 – 2023"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16 max-w-[1400px] mx-auto">

          {/* HERO */}
          <div className="mb-12 lg:mb-16">
            <ScrollFadeIn>
              <div className="mb-10 lg:mb-12 flex items-center gap-4 flex-wrap">
                <div className="w-[40px] h-[2px] bg-red" />
                <span className="font-mono text-base lg:text-lg uppercase tracking-[0.15em] text-ink font-bold">
                  Tredence
                </span>
                <span className="font-mono text-base lg:text-lg text-red font-bold">·</span>
                <span className="font-mono text-base lg:text-lg uppercase tracking-[0.15em] text-red font-bold">
                  The First Shot
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                
                <div className="lg:col-span-7">
                  <h2
                    className="font-display italic font-black text-ink text-5xl sm:text-7xl lg:text-[6.5rem] leading-[0.95] tracking-[-0.03em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    Clinical text,<br />
                    <span className="text-red">classified.</span>
                  </h2>
                </div>

                <div className="lg:col-span-5 flex items-end">
                  <p
                    className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.5] tracking-[-0.003em]"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    <span className="font-bold not-italic">My first internship.</span> Medical transcripts in, medical specialties out. Classical NLP — <span className="font-bold not-italic text-red">tokenize, tag, lemmatize, vectorize</span> — and a feature selection routine that earned its keep.
                  </p>
                </div>

              </div>
            </ScrollFadeIn>
          </div>

          {/* FIG. 01 — THE PIPELINE (interactive 4-stage demo) */}
          <div className="mb-16 lg:mb-20">
            <ScrollFadeIn>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-3">
                <div className="font-mono text-[13px] uppercase tracking-widest font-bold text-ink">
                  FIG. 01 · THE PIPELINE — CLEAN → PREPROCESS → SELECT → CLASSIFY
                </div>
                <div className="font-mono text-[13px] uppercase tracking-widest text-red font-bold">
                  2,377 TRANSCRIPTS · 40 SPECIALTIES
                </div>
              </div>

              <TredencePipelineDemo />

              <div className="flex justify-between items-center mt-6 text-[13px] font-mono uppercase gap-4 flex-wrap">
                <div className="text-soft-ink tracking-widest">
                  Dataset · MEDICAL TRANSCRIPTIONS (KAGGLE, sourced from MTSAMPLES.COM)
                </div>
                <div
                  className="font-display italic text-ink text-[18px]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  The method was classical. The limit wasn&apos;t the model.
                </div>
              </div>
            </ScrollFadeIn>
          </div>

          {/* FIG. 04 — THE FINAL LINE (3 cols: result · finding · takeaway) */}
          <div className="mb-20 lg:mb-32">
            <ScrollFadeIn>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-3">
                <div className="font-mono text-[13px] uppercase tracking-widest font-bold text-ink">
                  FIG. 02 · THE FINAL LINE — RESULT · FINDING · TAKEAWAY
                </div>
                <div className="font-mono text-[13px] uppercase tracking-widest text-red font-bold">
                  TREDENCE · 2022 – 2023
                </div>
              </div>

              <div className="bg-ink text-cream p-10 md:p-12 shadow-[8px_8px_0_#C8102E] border-[1.5px] border-ink">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">

                  {/* Col 1 — RESULT */}
                  <div className="flex flex-col border-b md:border-b-0 md:border-r-[1.5px] border-dashed border-cream/30 pb-7 md:pb-0 md:pr-7">
                    <div className="flex justify-between font-mono text-[13px] text-cream/50 mb-7 uppercase tracking-widest">
                      <span>WHAT WE MEASURED</span>
                      <span>03A</span>
                    </div>
                    <div
                      className="text-[40px] md:text-[48px] font-display font-black italic leading-[1] mb-5"
                      style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                    >
                      <span className="block text-cream">99% on 2 classes.</span>
                      <span className="block text-red">75% on 3.</span>
                    </div>
                    <p className="font-display italic text-lg leading-[1.5] text-cream/90 mt-auto" style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}>
                      Five classifiers tested across binary and multiclass settings. <span className="font-bold not-italic">All landed in a similar range</span> — and the ceiling dropped fast as classes were added.
                    </p>
                  </div>

                  {/* Col 2 — FINDING */}
                  <div className="flex flex-col border-b md:border-b-0 md:border-r-[1.5px] border-dashed border-cream/30 pb-7 md:pb-0 md:px-7">
                    <div className="flex justify-between font-mono text-[13px] text-cream/50 mb-7 uppercase tracking-widest">
                      <span>WHAT WE FOUND</span>
                      <span>03B</span>
                    </div>
                    <h3
                      className="text-[28px] md:text-[34px] font-display font-bold italic leading-[1.1] mb-5"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      The overlap lived in the <span className="text-red">data.</span>
                    </h3>
                    <p className="font-body text-base leading-[1.6] text-cream/80 font-light mt-auto">
                      Cosine and Jaccard similarity showed many transcripts were near-identical across specialties. Doctors write about surgery and history <span className="font-medium text-cream">regardless of department.</span>
                    </p>
                  </div>

                  {/* Col 3 — TAKEAWAY */}
                  <div className="flex flex-col md:pl-7">
                    <div className="flex justify-between font-mono text-[13px] text-cream/50 mb-7 uppercase tracking-widest">
                      <span>WHAT IT TAUGHT ME</span>
                      <span>03C</span>
                    </div>
                    <h3
                      className="text-[32px] md:text-[38px] font-display font-black italic leading-[1.1] mb-5 text-cream"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      <span className="text-red">Data quality</span> beats model choice.
                    </h3>
                    <p className="font-body text-base leading-[1.6] text-cream/80 font-light mt-auto">
                      Five different classifiers, one stubborn ceiling. <span className="text-red font-medium">The limit wasn&apos;t the model</span> — it was how cleanly the labels separated in the text.
                    </p>
                  </div>

                </div>
              </div>
            </ScrollFadeIn>
          </div>

          {/* CLOSING TRANSITION (Tredence → Research Shelf) */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-6 gap-8">
            <p
              className="font-display italic font-normal text-ink text-2xl lg:text-[1.75rem] leading-[1.4] max-w-[600px]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              Three internships. <span className="text-red font-bold">One arc.</span>
            </p>

            <Link
              href="#research-shelf"
              scroll={false}
              className="inline-flex items-center justify-center px-6 h-[44px] bg-ink text-cream font-mono text-[11px] uppercase tracking-[0.05em] font-medium hover:opacity-90 transition-opacity"
            >
              <span className="text-red">→</span>&nbsp;&nbsp;THE RESEARCH SHELF
            </Link>
          </div>

        </div>

        {/* SECTION BREAK — Tredence → Research Shelf */}
        <SectionBreak label="The Research Shelf" />

        {/* ============================================================
            HUSTLE FRAME — The Research Shelf · Chapter 02 Closing
            ============================================================ */}
        
        <div id="research-shelf" className="scroll-mt-16"></div>

        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16 mt-16 lg:mt-24">
          <TagBar
            left={<><span className="text-ink">Chapter </span><span className="text-red font-medium">02</span><span className="text-ink"> · Closing</span></>}
            center={<span className="text-red">The Research Shelf</span>}
            right="5 PAPERS · 2022 – 2024"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16 max-w-[1400px] mx-auto">

          {/* HERO */}
          <div className="mb-12 lg:mb-16">
            <ScrollFadeIn>
              <div className="flex items-center gap-4 mb-8 lg:mb-10">
                <div className="w-[40px] h-[2px] bg-red"></div>
                <span className="font-mono text-base lg:text-lg text-red font-bold uppercase tracking-[0.15em]">
                  THE BODY OF WORK, BRIEFLY
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

                <div className="lg:col-span-7">
                  <h2
                    className="font-display italic font-black text-ink text-6xl sm:text-7xl lg:text-[7.5rem] leading-[0.95] tracking-[-0.03em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    The <span className="text-red">shelf.</span>
                  </h2>
                </div>

                <div className="lg:col-span-5">
                  <p
                    className="font-display italic font-normal text-ink text-xl lg:text-2xl leading-[1.5] tracking-[-0.003em]"
                    style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                  >
                    Five papers between Vellore and the lab. <span className="font-bold not-italic">Three published, two whitepapers.</span> Different problems — clinical text, real faces, fake faces, tired faces, university operations — <span className="font-bold not-italic text-red">one collaborator across all of them.</span>
                  </p>
                </div>

              </div>
            </ScrollFadeIn>
          </div>

          {/* TOP STAT STRIP — 4 cells (dark) */}
          <div className="mb-12 lg:mb-16">
            <ScrollFadeIn>
              <div className="bg-ink text-cream grid grid-cols-2 md:grid-cols-4 divide-x divide-cream/20">
                
                <div className="p-6 md:p-8 flex items-baseline gap-4">
                  <div
                    className="font-display italic font-black text-red text-5xl lg:text-6xl leading-none"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    5
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-widest leading-tight">
                    PAPERS<br />
                    <span className="text-cream/60">2022 – 2024</span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex items-baseline gap-4">
                  <div
                    className="font-display italic font-black text-red text-5xl lg:text-6xl leading-none"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    3
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-widest leading-tight">
                    PUBLISHED<br />
                    <span className="text-cream/60">IEEE · IJRITCC</span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex items-baseline gap-4">
                  <div
                    className="font-display italic font-black text-red text-5xl lg:text-6xl leading-none"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    2
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-widest leading-tight">
                    WHITEPAPER<br />
                    <span className="text-cream/60">VIT · TECH M.</span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex items-baseline gap-4">
                  <div
                    className="font-display italic font-black text-red text-5xl lg:text-6xl leading-none"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    1
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-widest leading-tight">
                    RECURRING<br />
                    <span className="text-cream/60">CO-AUTHOR</span>
                  </div>
                </div>

              </div>
            </ScrollFadeIn>
          </div>

          {/* FIG. 01 — THE CATALOG (5 paper rows) */}
          <div className="mb-12 lg:mb-16">
            <ScrollFadeIn>
              <div className="border-[1.5px] border-ink bg-cream/40">

                {/* Header line */}
                <div className="border-b-[1.5px] border-ink py-3.5 px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 font-mono text-[13px] uppercase tracking-widest">
                  <div className="font-bold text-ink">FIG. 01 · THE CATALOG</div>
                  <div className="text-ink/60 hidden md:block">REVERSE CHRONOLOGICAL · NEWEST FIRST</div>
                  <div className="text-red font-medium">COLLABORATIVE WORK</div>
                </div>

                {/* Paper rows */}
                <div className="divide-y divide-ink/15">

                  {/* No. 01 — RAG Chatbot · 2024 · WHITEPAPER */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-6 lg:p-8 hover:bg-cream/70 transition-colors group">
                    <div className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-1 items-baseline">
                      <span
                        className="font-display italic font-black text-red text-3xl lg:text-4xl leading-none"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        2024
                      </span>
                    </div>
                    <div className="lg:col-span-9">
                      <div className="font-mono text-[12px] uppercase tracking-widest text-ink/50 mb-3">No. 01</div>
                      <h3
                        className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-[1.3] mb-3 tracking-[-0.005em]"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        A Retrieval-Augmented Generation (RAG) Chatbot personalized for VIT Vellore Operations
                      </h3>
                      <div className="font-mono text-[12px] uppercase tracking-widest text-ink/70">
                        VEER SANGHAVI · RASHI SOLANKI · VIT · <span className="text-red">FAISS</span> · <span className="text-red">LangChain</span> · <span className="text-red">GPT-3.5</span>
                      </div>
                    </div>
                    <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
                      
                      <a  href="#"
                        className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-2 hover:bg-ink transition-colors font-bold"
                      >
                        WHITEPAPER
                      </a>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-ink/50 text-left lg:text-right leading-tight">
                        VIT<br />INTERNAL
                      </div>
                    </div>
                  </div>

                  {/* No. 02 — StyleGAN2 Detection · 2024 · WHITEPAPER */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-6 lg:p-8 hover:bg-cream/70 transition-colors group">
                    <div className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-1 items-baseline">
                      <span
                        className="font-display italic font-black text-red text-3xl lg:text-4xl leading-none"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        2024
                      </span>
                    </div>
                    <div className="lg:col-span-9">
                      <div className="font-mono text-[12px] uppercase tracking-widest text-ink/50 mb-3">No. 02</div>
                      <h3
                        className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-[1.3] mb-3 tracking-[-0.005em]"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        Detecting Synthetic Human Faces Generated by StyleGAN2
                      </h3>
                      <div className="font-mono text-[12px] uppercase tracking-widest text-ink/70">
                        VEER SANGHAVI · RASHI SOLANKI · TECH MAHINDRA · <span className="text-red">STYLEGAN2 INVERSION</span> · <span className="text-red">XGBOOST</span>
                      </div>
                    </div>
                    <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
                      
                      <a  href="#"
                        className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-2 hover:bg-ink transition-colors font-bold"
                      >
                        WHITEPAPER
                      </a>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-ink/50 text-left lg:text-right leading-tight">
                        MAKERS LAB<br />TECH MAHINDRA
                      </div>
                    </div>
                  </div>

                  {/* No. 03 — Drowsiness Detection · 2024 · PUBLISHED */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-6 lg:p-8 hover:bg-cream/70 transition-colors group">
                    <div className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-1 items-baseline">
                      <span
                        className="font-display italic font-black text-red text-3xl lg:text-4xl leading-none"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        2024
                      </span>
                    </div>
                    <div className="lg:col-span-9">
                      <div className="font-mono text-[12px] uppercase tracking-widest text-ink/50 mb-3">No. 03</div>
                      <h3
                        className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-[1.3] mb-3 tracking-[-0.005em]"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        Enhancing Driver Safety: Real-Time Drowsiness Detection through Eye Aspect Ratio and CNN-Based Eye State Analysis
                      </h3>
                      <div className="font-mono text-[12px] uppercase tracking-widest text-ink/70">
                        VIT UNDERGRADUATE RESEARCH · <span className="text-red">OPENCV</span> · <span className="text-red">KERAS</span> · <span className="text-red">CNN</span>
                      </div>
                    </div>
                    <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
                      
                      <a  href="#"
                        className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-2 hover:bg-ink transition-colors font-bold"
                      >
                        PUBLISHED
                      </a>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-ink/50 text-left lg:text-right leading-tight">
                        IEEE<br />CONFERENCE
                      </div>
                    </div>
                  </div>

                  {/* No. 04 — Clinical Text Classification · 2023 · PUBLISHED */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-6 lg:p-8 hover:bg-cream/70 transition-colors group">
                    <div className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-1 items-baseline">
                      <span
                        className="font-display italic font-black text-red text-3xl lg:text-4xl leading-none"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        2023
                      </span>
                    </div>
                    <div className="lg:col-span-9">
                      <div className="font-mono text-[12px] uppercase tracking-widest text-ink/50 mb-3">No. 04</div>
                      <h3
                        className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-[1.3] mb-3 tracking-[-0.005em]"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        Clinical Text Classification Using Sequential Forward Selection
                      </h3>
                      <div className="font-mono text-[12px] uppercase tracking-widest text-ink/70">
                        DR. RAJKUMAR R. · VEER SANGHAVI · DR. JOLLY MASIH · RASHI SOLANKI · <span className="text-red">NLTK</span> · <span className="text-red">TF-IDF</span> · <span className="text-red">CATBOOST</span>
                      </div>
                    </div>
                    <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
                      
                      <a  href="#"
                        className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-2 hover:bg-ink transition-colors font-bold"
                      >
                        PUBLISHED
                      </a>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-ink/50 text-left lg:text-right leading-tight">
                        ICIITCEE<br />IEEE
                      </div>
                    </div>
                  </div>

                  {/* No. 05 — Facial Recognition Clusters · 2023 · PUBLISHED */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-6 lg:p-8 hover:bg-cream/70 transition-colors group">
                    <div className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-1 items-baseline">
                      <span
                        className="font-display italic font-black text-red text-3xl lg:text-4xl leading-none"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        2023
                      </span>
                    </div>
                    <div className="lg:col-span-9">
                      <div className="font-mono text-[12px] uppercase tracking-widest text-ink/50 mb-3">No. 05</div>
                      <h3
                        className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-[1.3] mb-3 tracking-[-0.005em]"
                        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                      >
                        Data Sharing based on Facial Recognition Clusters
                      </h3>
                      <div className="font-mono text-[12px] uppercase tracking-widest text-ink/70">
                        VIT UNDERGRADUATE RESEARCH · <span className="text-red">FACENET</span> · <span className="text-red">CLUSTERING</span> · <span className="text-red">IMAGE MATCHING</span>
                      </div>
                    </div>
                    <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
                      
                      <a  href="#"
                        className="inline-flex items-center justify-center bg-red text-cream font-mono text-[10px] tracking-widest uppercase px-4 py-2 hover:bg-ink transition-colors font-bold"
                      >
                        PUBLISHED
                      </a>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-ink/50 text-left lg:text-right leading-tight">
                        IJRITCC<br />JOURNAL
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </ScrollFadeIn>
          </div>

          {/* CHAPTER 03 CTA PANEL */}
          <div className="mb-10 lg:mb-12">
            <ScrollFadeIn>
              <div className="bg-ink text-cream shadow-[8px_8px_0_#C8102E] border-[1.5px] border-ink p-10 md:p-14 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">

                <div className="flex items-start gap-6 lg:gap-10">
                  <span
                    className="font-display italic font-black text-red text-7xl lg:text-[9rem] leading-none tracking-[-0.03em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    03
                  </span>
                  <div className="flex flex-col gap-3 max-w-[700px]">
                    <div className="flex items-center gap-3 mb-1">
                      <div className="w-[30px] h-[2px] bg-red"></div>
                      <span className="font-mono text-[13px] uppercase tracking-widest text-red font-bold">
                        CHAPTER 03 · THE MOVE
                      </span>
                    </div>
                    <h3
                      className="font-display italic font-black text-cream text-4xl lg:text-[3rem] leading-[1.05] tracking-[-0.01em]"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      From Vellore to <span className="text-red">Tempe.</span>
                    </h3>
                    <p
                      className="font-display italic font-normal text-cream/85 text-lg lg:text-xl leading-[1.5] mt-2"
                      style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                    >
                      <span className="font-bold not-italic text-cream">August 2024.</span> The first time on the other side of the planet. ASU. The shift from doing data science to deciding where to point it.
                    </p>
                  </div>
                </div>

                <Link
                  href="#the-move"
                  scroll={false}
                  className="inline-flex items-center justify-center px-7 lg:px-9 h-[60px] bg-cream text-ink font-mono text-[14px] uppercase tracking-[0.05em] font-bold hover:bg-red hover:text-cream transition-colors whitespace-nowrap"
                >
                  BEGIN CHAPTER 03 →
                </Link>

              </div>
            </ScrollFadeIn>
          </div>

          {/* FOOTER LINE */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div className="font-mono text-[13px] uppercase tracking-widest text-ink/50 font-medium">
              END · CHAPTER 02 · HUSTLE &amp; RECEIPTS
            </div>
            <div
              className="font-display italic font-bold text-ink text-lg lg:text-xl leading-tight tracking-[-0.003em]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              Three internships. Five papers. <span className="text-red">One arc.</span>
            </div>
          </div>

        </div>

      </section>

      {/* ============================================================
          SECTION 3 — THE MOVE
          ============================================================ */}
      <section id="the-move" className="scroll-mt-16">

        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16">
          <TagBar
            left={<><span className="text-ink">Chapter </span><span className="text-red font-medium">03</span></>}
            center={<span className="text-red">The Move</span>}
            right="Tempe, Arizona · Aug 2024 — May 2026"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

            {/* LEFT COLUMN */}
            <div className="lg:col-span-3">

              {/* Kicker */}
              <div className="mb-8 lg:mb-10">
                <Kicker>AUGUST 2024 · LANDED</Kicker>
              </div>

              {/* Headline composition: 03 + The / — Move */}
              <div className="relative">
                {/* Top row: 03 (red) and "The" (ink) side by side */}
                <div className="flex items-start gap-4 lg:gap-8">
                  <span 
                    className="font-display italic font-black text-red text-[7rem] sm:text-[11rem] lg:text-[15rem] leading-[0.85] tracking-[-0.05em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    03
                  </span>
                  <span 
                    className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1.1] tracking-[-0.03em] mt-4 lg:mt-8"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    The
                  </span>
                </div>
                
                {/* Em dash + Move, indented to align under "The" */}
                <div className="ml-[7.5rem] lg:ml-[17rem] -mt-4 lg:-mt-6 flex items-baseline gap-3 lg:gap-5">
                  <span 
                    className="font-display italic font-black text-red text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1] tracking-[-0.03em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    —
                  </span>
                  <span 
                    className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1] tracking-[-0.03em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    Move
                  </span>
                </div>
              </div>

              {/* Body lead */}
              <p
                className="font-display italic font-bold text-ink text-lg sm:text-xl lg:text-[1.5rem] leading-[1.4] tracking-[-0.003em] mt-12 lg:mt-16 max-w-[640px]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                ASU. <span className="text-red">The friends in this photo.</span><br />
                A dorm, and a stack of textbooks I didn&apos;t always open.
              </p>

              {/* Stat strip: 3 cells, no vertical dividers */}
              <div className="mt-10 lg:mt-14 max-w-[640px] border-y border-dashed border-ink/40 grid grid-cols-3">
                <div className="py-4 pr-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">LOCATION</div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">TEMPE, AZ</div>
                </div>
                <div className="py-4 px-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">YEARS</div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">2024 – 2026</div>
                </div>
                <div className="py-4 pl-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">WHAT</div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">THE OTHER HALF</div>
                </div>
              </div>

              {/* Pull quote panel */}
              <div className="mt-10 lg:mt-14 max-w-[670px]">
                
                <div className="mb-4 lg:mb-6">
                  <Kicker>IN ONE LINE</Kicker>
                </div>

                <p
                  className="font-display italic font-normal text-ink text-2xl sm:text-3xl lg:text-[2rem] leading-[1.25] tracking-[-0.005em]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  I came in good at the technical side. <span className="text-red font-bold underline decoration-red decoration-2 underline-offset-4">The other half</span> is what I picked up here.
                </p>

              </div>

              {/* What I picked up */}
              <div className="mt-12 lg:mt-16 max-w-[760px] border-t border-dashed border-ink/40 pt-6">
                <div className="mb-4">
                  <Kicker>WHAT I PICKED UP</Kicker>
                </div>
                <p className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium leading-[1.8]">
                  A/B TESTING · EXPERIMENTATION · STATS &amp; PROBABILITY · ANALYTICAL REASONING · BUSINESS/PRODUCT SENSE
                </p>
                <div className="mt-6 border-b border-dashed border-ink/40"></div>
              </div>

            </div>

            {/* RIGHT COLUMN — Photo */}
            <div className="lg:col-span-2">
              <PhotoCard
                src="/photos/ASU%20friends.png"
                alt="The ASU group, photographed in a mirror in Sedona, 2025"
                width={520}
                height={680}
                label="THE MOVE"
                fig="FIG. 03"
                caption={"THE GROUP · SEDONA · 2025"}
              />

              <p
                className="font-display italic font-normal text-ink text-[20px] leading-[1.4] mt-3 max-w-[520px]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                <span className="text-red font-bold italic">This is just where</span> I am right now.
              </p>

            </div>

          </div>

          {/* Footer line — END · CHAPTER 03 + To be continued (link) */}
          <div className="mt-16 lg:mt-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-t-[1.5px] border-ink pt-6">
            <div className="font-mono text-[16px] uppercase tracking-widest text-ink/50 font-medium">
              END · CHAPTER 03 · THE MOVE
            </div>
            <Link
              href="#the-next"
              scroll={false}
              className="font-display italic font-bold text-red text-[20px] leading-tight tracking-[-0.003em] hover:opacity-80 transition-opacity inline-flex items-center gap-2"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              To be Continued. <span className="text-red">↓</span>
            </Link>
          </div>

        </div>
      </section>

      {/* ============================================================
          SECTION 4 — WHAT'S NEXT
          ============================================================ */}
      <section id="the-next" className="scroll-mt-16">

        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16">
          <TagBar
            left={<><span className="text-ink">Chapter </span><span className="text-red font-medium">04</span></>}
            center={<span className="text-red">What&rsquo;s Next</span>}
            right="New York · Starting May 2026"
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

            {/* LEFT COLUMN */}
            <div className="lg:col-span-3">

              {/* Kicker */}
              <div className="mb-8 lg:mb-10">
                <Kicker>MAY 2026 · STARTING</Kicker>
              </div>

              {/* Headline composition: 04 + What's / — Next */}
              <div className="relative">
                {/* Top row: 04 (red) and "What's" (ink) side by side */}
                <div className="flex items-start gap-4 lg:gap-8">
                  <span 
                    className="font-display italic font-black text-red text-[7rem] sm:text-[11rem] lg:text-[15rem] leading-[0.85] tracking-[-0.05em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    04
                  </span>
                  <span 
                    className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1.1] tracking-[-0.03em] mt-4 lg:mt-8"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    What&rsquo;s
                  </span>
                </div>
                
                {/* Em dash + Next, indented to align under "What's" */}
                <div className="ml-[7.5rem] lg:ml-[17rem] -mt-4 lg:-mt-6 flex items-baseline gap-3 lg:gap-5">
                  <span 
                    className="font-display italic font-black text-red text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1] tracking-[-0.03em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    —
                  </span>
                  <span 
                    className="font-display italic font-black text-ink text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[1] tracking-[-0.03em]"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
                  >
                    Next
                  </span>
                </div>
              </div>

              {/* Body lead */}
              <p
                className="font-display italic font-bold text-ink text-lg sm:text-xl lg:text-[1.5rem] leading-[1.4] tracking-[-0.003em] mt-12 lg:mt-16 max-w-[640px]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                <span className="text-red">New York.</span> A new chair.<br />
                AI Engineer at the American Arbitration Association.
              </p>

              {/* Stat strip: 3 cells */}
              <div className="mt-10 lg:mt-14 max-w-[640px] border-y border-dashed border-ink/40 grid grid-cols-3">
                <div className="py-4 pr-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">LOCATION</div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">NEW YORK, NY</div>
                </div>
                <div className="py-4 px-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">STARTING</div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">MAY 2026</div>
                </div>
                <div className="py-4 pl-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-red font-medium">ROLE</div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium mt-2">AI ENGINEER</div>
                </div>
              </div>

              {/* Pull quote panel */}
              <div className="mt-10 lg:mt-14 max-w-[670px]">
                
                <div className="mb-4 lg:mb-6">
                  <Kicker>IN ONE LINE</Kicker>
                </div>

                <p
                  className="font-display italic font-normal text-ink text-2xl sm:text-3xl lg:text-[2rem] leading-[1.25] tracking-[-0.005em]"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  Pune <span className="text-red">→</span> Vellore <span className="text-red">→</span> Tempe <span className="text-red">→</span> <span className="text-red font-bold">New York.</span>
                </p>

              </div>

              {/* The Work Ahead */}
              <div className="mt-12 lg:mt-16 max-w-[760px] border-t border-dashed border-ink/40 pt-6">
                <div className="mb-4">
                  <Kicker>THE WORK AHEAD</Kicker>
                </div>
                <p className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink font-medium leading-[1.8]">
                  AI ENGINEERING · APPLIED ML · LLM SYSTEM · PRODUCTION · LEARNING ON THE JOB
                </p>
                <div className="mt-6 border-b border-dashed border-ink/40"></div>
              </div>

            </div>

            {/* RIGHT COLUMN — Photo */}
            <div className="lg:col-span-2">
              <PhotoCard
                src="/photos/Veer%20NY.png"
                alt="Veer at the New York skyline, WTC, 2025"
                width={520}
                height={680}
                label="WHAT'S NEXT"
                fig="FIG. 04"
                caption={"NEW YORK · WTC · 2025"}
              />

              <p
                className="font-display italic font-bold text-red text-[20px] leading-[1.4] mt-3 max-w-[520px]"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                The skyline <span className="text-ink not-italic font-normal italic">from the other side.</span>
              </p>

            </div>

          </div>

          {/* Footer line — BEGIN · CHAPTER 04 + To be Written (static) */}
          <div className="mt-16 lg:mt-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-t-[1.5px] border-ink pt-6">
            <div className="font-mono text-[16px] uppercase tracking-widest text-ink/50 font-medium">
              BEGIN · CHAPTER 04 · WHAT&rsquo;S NEXT
            </div>
            <div
              className="font-display italic font-bold text-red text-[20px] leading-tight tracking-[-0.003em]"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              To be Written.
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================
          SECTION 5 — CLOSING · The Match Programme
          ============================================================ */}
      <section id="closing" className="scroll-mt-16">

        {/* TagBar */}
        <div className="px-6 sm:px-10 lg:px-16">
          <TagBar
            left={<span className="text-red font-medium">CLOSING</span>}
            center={<span className="text-ink">MATCH PROGRAMME</span>}
            right={<><span className="text-ink">TWO PINNACLES · </span><span className="text-ink">ONE ANTHEM</span></>}
          />
        </div>

        {/* Main content */}
        <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-12 lg:pb-16">

          {/* HERO — centered */}
          <div className="flex flex-col items-center text-center mb-12 lg:mb-16 max-w-[1400px] mx-auto">
            
            <div className="flex items-center gap-4 mb-6">
              <div className="w-[24px] h-[1.5px] bg-red"></div>
              <Kicker>WHY THIS IS CALLED WHAT IT IS</Kicker>
              <div className="w-[24px] h-[1.5px] bg-red"></div>
            </div>

            <h2
              className="font-display italic font-black text-ink text-5xl sm:text-7xl lg:text-[7rem] leading-[0.95] tracking-[-0.03em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
            >
              Dream <span className="text-red">Seasons.</span>
            </h2>

            <p className="font-mono text-[15px] uppercase tracking-widest text-ink/60 font-medium mt-8">
              THE PORTFOLIO IS NAMED AFTER THEM
            </p>
          </div>

          {/* TWO MATCH CARDS — side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 lg:mb-16 max-w-[1400px] mx-auto">

            {/* MATCH 1 — Cavaliers vs Warriors */}
            <div>
              <div className="flex justify-between items-baseline mb-5 pb-3 border-b border-dashed border-ink/30">
                <div className="font-mono text-[13px] uppercase tracking-widest text-red font-bold">
                  NBA FINALS · GAME 7
                </div>
                <div className="font-mono text-[13px] uppercase tracking-widest text-ink/70 font-medium">
                  JUNE 19, 2016
                </div>
              </div>

              <PhotoCard
                src="/photos/LeBron%20block.png"
                alt="LeBron James, the block — Game 7, NBA Finals 2016"
                width={680}
                height={460}
              />

              <div className="mt-6 flex justify-between items-baseline pb-2 border-b border-dashed border-ink/30">
                <span
                  className="font-display italic font-black text-red text-xl lg:text-2xl tracking-tight"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  CAVALIERS
                </span>
                <span
                  className="font-display italic font-black text-ink text-xl lg:text-2xl tracking-tight"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  93 - 89
                </span>
                <span
                  className="font-display italic font-black text-ink text-xl lg:text-2xl tracking-tight"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  WARRIORS
                </span>
              </div>

              <p
                className="font-display italic font-normal text-ink text-lg lg:text-xl leading-[1.55] mt-5"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                <span className="font-bold not-italic">Down 3–1 in the series.</span> Iguodala to Curry, back to Iguodala, up for the layup... <span className="text-red font-bold">OH! Blocked by James!</span>
              </p>
            </div>

            {/* MATCH 2 — Liverpool vs Tottenham */}
            <div>
              <div className="flex justify-between items-baseline mb-5 pb-3 border-b border-dashed border-ink/30">
                <div className="font-mono text-[13px] uppercase tracking-widest text-red font-bold">
                  UEFA CHAMPIONS LEAGUE FINAL
                </div>
                <div className="font-mono text-[13px] uppercase tracking-widest text-ink/70 font-medium">
                  JUNE 01, 2019
                </div>
              </div>

              <PhotoCard
                src="/photos/Liverpool.png"
                alt="Liverpool team photo — UCL Final 2019"
                width={680}
                height={460}
              />

              <div className="mt-6 flex justify-between items-baseline pb-2 border-b border-dashed border-ink/30">
                <span
                  className="font-display italic font-black text-red text-xl lg:text-2xl tracking-tight"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  LIVERPOOL
                </span>
                <span
                  className="font-display italic font-black text-ink text-xl lg:text-2xl tracking-tight"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  2 - 0
                </span>
                <span
                  className="font-display italic font-black text-ink text-xl lg:text-2xl tracking-tight"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  TOTTENHAM
                </span>
              </div>

              <p
                className="font-display italic font-normal text-ink text-lg lg:text-xl leading-[1.55] mt-5"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                Two weeks after coming back from <span className="font-bold not-italic">3–0 down to Barcelona in the semi final.</span> <span className="text-red font-bold">Corner taken quickly... Origi!</span>
              </p>
            </div>

          </div>

          {/* THE ANTHEM — dark panel with red shadow */}
          <div className="bg-ink text-cream shadow-[8px_8px_0_#C8102E] border-[1.5px] border-ink py-10 lg:py-14 px-8 mb-12 lg:mb-16 text-center max-w-[1400px] mx-auto">
            <div className="font-mono text-[14px] uppercase tracking-widest text-red font-bold mb-5">
              THE ANTHEM
            </div>
            <h3
              className="font-display italic font-black text-cream text-3xl sm:text-5xl lg:text-[3.5rem] leading-tight tracking-[-0.01em]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
            >
              You&rsquo;ll Never <span className="text-red">Walk Alone.</span>
            </h3>
            <p
              className="font-display italic font-normal text-cream/70 text-lg lg:text-xl mt-5 max-w-[760px] mx-auto"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
            >
              Sung at Anfield before every match · the line that holds the whole thing together
            </p>
          </div>

          {/* GET IN TOUCH — contact card */}
          <div className="max-w-[1400px] mx-auto">
            <div className="mb-12 lg:mb-16">
              <Kicker>GET IN TOUCH</Kicker>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 border-t-[1.5px] border-ink pt-10">
              
              <div>
                <div className="font-mono text-[14px] uppercase tracking-widest text-red font-bold mb-4">
                  EMAIL
                </div>
                
                <a  href="mailto:veersanghavi8@gmail.com"
                  className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-tight tracking-[-0.005em] hover:text-red transition-colors break-all"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  veersanghavi8@gmail.com
                </a>
              </div>

              <div>
                <div className="font-mono text-[14px] uppercase tracking-widest text-red font-bold mb-4">
                  LINKEDIN
                </div>
                
                <a  href="https://linkedin.com/in/veer-sanghavi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-tight tracking-[-0.005em] hover:text-red transition-colors"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  /veer-sanghavi
                </a>
              </div>

              <div>
                <div className="font-mono text-[14px] uppercase tracking-widest text-red font-bold mb-4">
                  GITHUB
                </div>
                
                <a  href="https://github.com/veer64"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-tight tracking-[-0.005em] hover:text-red transition-colors"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  /veer64
                </a>
              </div>

              <div>
                <div className="font-mono text-[14px] uppercase tracking-widest text-red font-bold mb-4">
                  PHONE
                </div>
                
                <a  href="tel:+16028209860"
                  className="font-display italic font-bold text-ink text-xl lg:text-2xl leading-tight tracking-[-0.005em] hover:text-red transition-colors"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
                >
                  +1 · 602 · 820 · 9860
                </a>
              </div>

            </div>

            <div className="flex justify-end mt-12 lg:mt-16">
              <div
                className="font-display italic font-black text-red text-3xl lg:text-4xl tracking-tight"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 0' }}
              >
                YNWA
              </div>
            </div>

          </div>

        </div>
      </section>
      

    </>
  );
}
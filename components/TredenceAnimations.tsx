'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ============================================================
   Stage 1 — CLEAN: 4 transcript records, 1 filtered out
   ============================================================ */
function StageClean() {
  return (
    <div className="w-full flex flex-col h-full justify-center font-mono">
      <div className="flex flex-col gap-3 w-full max-w-[600px]">
        <div className="text-[10px] text-cream/40 uppercase tracking-widest mb-2">
          TRANSCRIPT RECORDS
        </div>

        {/* Record 1 */}
        <div className="bg-cream/5 border border-cream/10 p-4 text-[13px] text-cream leading-[1.6]">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] text-red font-bold">REC_8492</span>
            <span className="text-[10px] text-cream/40">142 TOKENS</span>
          </div>
          <div className="text-cream/90 line-clamp-2 text-ellipsis">
            &ldquo;This 23 year old female presents with complaints of seasonal allergies. Patient reports sneezing, nasal congestion...&rdquo;
          </div>
        </div>

        {/* Record 2 */}
        <div className="bg-cream/5 border border-cream/10 p-4 text-[13px] text-cream leading-[1.6]">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] text-red font-bold">REC_8493</span>
            <span className="text-[10px] text-cream/40">208 TOKENS</span>
          </div>
          <div className="text-cream/90 line-clamp-2 text-ellipsis">
            &ldquo;Patient admitted with chest pain. History of hypertension and irregular heartbeat. ECG performed...&rdquo;
          </div>
        </div>

        {/* Record 3 — Filtered out */}
        <motion.div
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0.3, x: 20 }}
          transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
          className="bg-red/5 border border-red/20 p-4 text-[13px] text-cream leading-[1.6] relative overflow-hidden"
        >
          <div className="absolute top-1/2 left-4 right-4 h-[1px] bg-red -translate-y-1/2 z-10" />
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] text-red font-bold">REC_8494</span>
            <span className="text-[10px] text-red font-bold flex items-center gap-2">
              {'< 50 TOKENS'} <span>✖</span>
            </span>
          </div>
          <div className="text-cream/50 italic">
            &ldquo;Short note. Mild allergy.&rdquo;
          </div>
        </motion.div>

        {/* Record 4 */}
        <div className="bg-cream/5 border border-cream/10 p-4 text-[13px] text-cream leading-[1.6]">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] text-red font-bold">REC_8495</span>
            <span className="text-[10px] text-cream/40">186 TOKENS</span>
          </div>
          <div className="text-cream/90 line-clamp-2 text-ellipsis">
            &ldquo;Post operative report indicates stable vitals. No complications observed during procedure. Patient recovering well...&rdquo;
          </div>
        </div>
      </div>

      <div className="mt-8 self-start px-3 py-1.5 bg-red/10 border border-red/30 text-red text-[10px] font-bold tracking-widest uppercase flex items-center gap-2">
        FILTERED · ≥50 TOKENS
        <span className="text-red">✔</span>
      </div>
    </div>
  );
}

/* ============================================================
   Stage 2 — PREPROCESS: input transcript → token cloud
   ============================================================ */
function StagePreprocess() {
  const tokens = [
    'female', 'presents', 'complaints', 'seasonal', 'allergies',
    'patient', 'sneezing', 'nasal', 'congestion', 'throat',
    'irritation', 'vitals', 'stable', 'infection',
  ];

  return (
    <div className="w-full flex flex-col h-full justify-center font-mono">
      <div className="flex flex-col gap-8 w-full max-w-[600px]">
        <div className="flex flex-col gap-3">
          <div className="text-[10px] text-cream/40 uppercase tracking-widest">INPUT</div>
          <div className="bg-cream/5 border border-cream/10 p-5 text-[13px] text-cream/70 italic leading-[1.6]">
            &ldquo;This 23 year old female presents with complaints of seasonal allergies.<br />
            Patient reports sneezing, nasal congestion, and mild throat irritation.<br />
            Vitals are stable with no signs of infection.&rdquo;
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="text-[10px] text-cream/40 uppercase tracking-widest">OUTPUT TOKENS</div>
          <div className="flex flex-wrap gap-2.5 mt-1">
            {tokens.map((token, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-cream/10 border border-cream/20 text-[12px] text-cream"
              >
                {token}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 self-start px-3 py-1.5 bg-red/10 border border-red/30 text-red text-[10px] font-bold tracking-widest uppercase">
        TF-IDF FEATURES GENERATED
      </div>
    </div>
  );
}

/* ============================================================
   Stage 3 — SELECT: 5,000 features → 6 selected w/ scores
   ============================================================ */
function StageSelect() {
  const features = [
    { name: 'TFIDF_allergies', score: 0.75 },
    { name: 'TFIDF_congestion', score: 0.68 },
    { name: 'TFIDF_sneezing', score: 0.62 },
    { name: 'TFIDF_throat', score: 0.58 },
    { name: 'TFIDF_vitals', score: 0.55 },
    { name: 'TFIDF_infection', score: 0.52 },
  ];

  return (
    <div className="w-full flex flex-col h-full justify-center font-mono">
      <div className="flex flex-col gap-8 w-full max-w-[500px]">
        <div className="flex justify-between items-center bg-cream/5 border border-cream/10 p-5">
          <div className="text-[10px] text-cream/40 uppercase tracking-widest">BEFORE</div>
          <div className="text-[14px] text-cream font-bold">~5,000 FEATURES</div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="text-[10px] text-cream/40 uppercase tracking-widest">AFTER</div>
          <div className="flex flex-col gap-3 mt-1">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-5 text-[12px]">
                <div className="w-[140px] text-red">{f.name}</div>
                <div className="flex-1 bg-cream/10 h-1.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${f.score * 100}%` }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: 'easeOut' }}
                    className="h-full bg-cream/80"
                  />
                </div>
                <div className="w-[40px] text-right text-cream/50">{f.score.toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 self-start px-3 py-1.5 bg-red/10 border border-red/30 text-red text-[10px] font-bold tracking-widest uppercase">
        TOP FEATURES SELECTED
      </div>
    </div>
  );
}

/* ============================================================
   Stage 4 — CLASSIFY: 5 classifiers, similar accuracies
   ============================================================ */
function StageClassify() {
  const models = [
    { name: 'LogReg', val: 0.78, bar: '████████' },
    { name: 'CatBoost', val: 0.76, bar: '███████' },
    { name: 'SVM', val: 0.75, bar: '██████' },
    { name: 'RF', val: 0.73, bar: '█████' },
    { name: 'GBT', val: 0.72, bar: '████' },
  ];

  return (
    <div className="w-full flex flex-col h-full justify-center font-mono">
      <div className="flex flex-col gap-6 w-full max-w-[400px]">
        {models.map((m, i) => (
          <div key={i} className="flex items-center gap-5 text-[14px]">
            <div className="w-[80px] text-cream">{m.name}</div>
            <div className="flex-1 tracking-widest leading-none mt-1">
              <span className="text-red">{m.bar}</span>
            </div>
            <div className="w-[40px] text-right text-cream">{m.val.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   TredencePipelineDemo — Auto-cycling 4-stage pipeline
   The big interactive moment of the Tredence frame
   ============================================================ */

const PIPELINE_STAGES = [
  { num: '01', title: 'CLEAN' },
  { num: '02', title: 'PREPROCESS' },
  { num: '03', title: 'SELECT' },
  { num: '04', title: 'CLASSIFY' },
];

export function TredencePipelineDemo() {
  const [activeStage, setActiveStage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <div
      className="border-[1.5px] border-ink bg-cream shadow-[8px_8px_0_#C8102E]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col md:flex-row min-h-[400px]">
        
        {/* LEFT — stage menu */}
        <div className="w-full md:w-1/4 border-b-[1.5px] md:border-b-0 md:border-r-[1.5px] border-ink flex flex-col">
          {PIPELINE_STAGES.map((stage, i) => (
            <button
              key={i}
              onMouseEnter={() => setActiveStage(i)}
              className={`flex-1 flex flex-col items-start justify-center text-left py-6 px-8 transition-colors duration-300 border-l-[3px] border-b-[1px] last:border-b-0 border-b-ink/10 ${
                activeStage === i
                  ? 'border-l-red bg-cream'
                  : 'border-l-transparent bg-cream/40 hover:bg-cream/70'
              }`}
            >
              <div className="font-mono text-[13px] font-bold tracking-wider uppercase text-ink">
                <span className="text-red">{stage.num}</span> · {stage.title}
              </div>
            </button>
          ))}
        </div>

        {/* RIGHT — visualization area */}
        <div className="w-full md:w-3/4 bg-ink p-10 md:p-16 relative overflow-hidden text-cream flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="w-full flex"
            >
              {activeStage === 0 && <StageClean />}
              {activeStage === 1 && <StagePreprocess />}
              {activeStage === 2 && <StageSelect />}
              {activeStage === 3 && <StageClassify />}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
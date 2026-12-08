import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Check, CheckCircle2, MapPin } from 'lucide-react';

interface ProcessSectionProps {
  onOpenConsult: (topic?: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const STEPS = [
  {
    number: '01',
    stageTag: 'Day 01 · Soft Screening',
    title: 'Clear guidance',
    detail:
      'Honest eligibility mapping across 11 partner banks before any formal application is submitted—protecting your CIBIL score.',
    deliverable: 'Zero blind multi-bank inquiries',
  },
  {
    number: '02',
    stageTag: 'Day 01–02 · File Structuring',
    title: 'Personal support',
    detail:
      'A dedicated Selaqui advisor helps organize your KYC, ITR/GST, and property documents so credit teams say yes faster.',
    deliverable: 'Doorstep document check across Doon',
  },
  {
    number: '03',
    stageTag: 'Day 02–04 · Desk Coordination',
    title: 'Regular follow-up',
    detail:
      'We follow up directly with bank credit, valuation, and legal desks every single day so your file never gets stuck in queues.',
    deliverable: 'Daily sanction status updates',
  },
  {
    number: '04',
    stageTag: 'Closure · Disbursal',
    title: 'From enquiry to disbursal',
    detail:
      'End-to-end accountability—from comparing term sheets transparently right through agreement signing and final fund transfer.',
    deliverable: 'Complete fee & ROI clarity upfront',
  },
];

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenConsult }) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Continuous scroll-linked spine progress across the 4 stages
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 68%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIndex = Math.min(
      STEPS.length - 1,
      Math.max(0, Math.floor(latest * STEPS.length))
    );
    setActiveIndex(nextIndex);
  });

  const scrollToStep = (idx: number) => {
    setActiveIndex(idx);
    const targetEl = cardRefs.current[idx];
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeStep = STEPS[activeIndex];

  return (
    <section
      id="process"
      className="py-20 sm:py-28 lg:py-32 bg-ice-atmosphere border-t border-slate-200/60 relative overflow-x-clip"
    >
      {/* Blended Atmospheric Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:flex items-center justify-center absolute inset-x-0 top-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
      >
        <span className="font-serif uppercase tracking-[-0.03em] text-[13vw] leading-none bg-gradient-to-b from-[#0A46A3]/[0.055] via-[#2563EB]/[0.02] to-transparent bg-clip-text text-transparent whitespace-nowrap">
          Guidance
        </span>
      </div>

      {/* Subtle 2D Architectural Arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
      >
        <path
          d="M-60 640 C 320 560, 560 220, 1260 110"
          stroke="#C8D6EE"
          strokeWidth="1.25"
        />
        <circle cx="880" cy="240" r="300" stroke="#D8E3F4" strokeWidth="1" />
      </svg>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Architectural Index Rule */}
        <div className="flex items-center justify-between border-b border-slate-900/10 pb-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          <span>04 / The Help Express Difference</span>
          <span className="hidden sm:inline">Scroll-Synced Journey · Since 2018</span>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
          {/* LEFT STICKY EDITORIAL COLUMN + LIVE SCROLL STAGE HUD */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative">
              <span
                aria-hidden="true"
                className="hidden sm:block pointer-events-none select-none absolute left-[2px] top-[2px] font-serif text-[38px] sm:text-[54px] xl:text-[64px] leading-[0.98] tracking-[-0.035em] font-medium text-transparent"
                style={{ WebkitTextStroke: '1px rgba(10, 70, 163, 0.14)' }}
              >
                A loan journey,
                <br />
                with someone
              </span>

              <div className="overflow-hidden relative">
                <motion.h2
                  initial={{ y: '105%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                  className="font-serif text-[38px] sm:text-[54px] xl:text-[64px] leading-[0.98] tracking-[-0.035em] font-medium bg-gradient-to-br from-[#071636] via-[#0B2D6E] to-[#0A46A3] bg-clip-text text-transparent pb-1"
                >
                  A loan journey,
                  <br />
                  with someone
                </motion.h2>
              </div>

              <div className="overflow-hidden relative inline-block">
                <motion.p
                  initial={{ y: '105%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.08 }}
                  className="font-editorial italic text-[38px] sm:text-[54px] xl:text-[64px] leading-[1.02] text-[#0A46A3] font-semibold"
                >
                  by your side<span className="text-[#2563EB]">.</span>
                </motion.p>
                <svg
                  viewBox="0 0 210 12"
                  fill="none"
                  className="w-44 sm:w-56 h-3 mt-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M4 8.5C64 2.5 144 2.5 204 7.5"
                    stroke="#2563EB"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Live Scroll-Synced Active Stage HUD */}
            <div className="mt-7 rounded-2xl bg-white/95 border border-[#D4DFEF] shadow-[0_14px_38px_rgba(7,22,54,0.06)] p-4.5 max-w-md">
              <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.16em]">
                <span className="inline-flex items-center gap-2 text-[#0A46A3]">
                  <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                  Stage {activeStep.number} of 04
                </span>
                <span className="text-slate-400 tabular-nums">
                  {Math.round(((activeIndex + 1) / STEPS.length) * 100)}% Complete
                </span>
              </div>

              <p className="mt-2 font-serif text-[20px] font-semibold text-[#071636] leading-tight">
                {activeStep.title}
              </p>
              <p className="mt-1 text-[12.5px] text-slate-500">
                {activeStep.deliverable}
              </p>

              {/* Step Quick-Jump Progress Pills */}
              <div className="mt-3.5 grid grid-cols-4 gap-1.5">
                {STEPS.map((s, idx) => (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => scrollToStep(idx)}
                    aria-label={`Jump to stage ${s.number}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx <= activeIndex ? 'bg-[#0A46A3]' : 'bg-[#DCE5F5]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => onOpenConsult('Talk to Our Team')}
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 rounded-full bg-[#0A46A3] hover:bg-[#07357D] text-white text-[14px] font-medium px-6 py-3.5 shadow-[0_14px_30px_rgba(10,70,163,0.25)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group overflow-hidden"
              >
                <span>Talk to our team</span>
                <span className="relative w-4 h-4 overflow-hidden inline-flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 absolute transition-transform duration-300 group-hover:translate-x-5" />
                  <ArrowRight className="w-4 h-4 absolute -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenConsult('Dehradun Office Inquiry')}
                className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-[13.5px] font-medium text-slate-600 hover:text-[#0A46A3] sm:pl-4 sm:border-l border-slate-300 cursor-pointer transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#0A46A3]" />
                <span>Selaqui, Dehradun</span>
              </button>
            </div>

            {/* Compact Firm Heritage Strip */}
            <div className="mt-9 pt-6 border-t border-slate-300/70 grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#071636] tabular-nums leading-none">
                  2018
                </p>
                <p className="mt-1 text-[11px] sm:text-[11.5px] text-slate-500">Serving Doon</p>
              </div>
              <div className="border-l border-slate-300/70 pl-4">
                <p className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#0A46A3] tabular-nums leading-none">
                  11
                </p>
                <p className="mt-1 text-[11px] sm:text-[11.5px] text-slate-500">Bank Desks</p>
              </div>
              <div className="border-l border-slate-300/70 pl-4">
                <p className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#2563EB] leading-none">
                  1 File
                </p>
                <p className="mt-1 text-[11px] sm:text-[11.5px] text-slate-500">Zero CIBIL Noise</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Scroll-Driven Vertical Journey Rail */}
          <div className="lg:col-span-7">
            <div ref={timelineRef} className="relative pl-8 sm:pl-10 space-y-6">
              {/* Continuous Scroll-Linked Vertical Spine */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] top-8 bottom-8 w-[2px] bg-[#D4DFEF]"
              >
                <motion.div
                  style={{ scaleY: smoothProgress }}
                  className="w-full h-full bg-gradient-to-b from-[#0A46A3] via-[#2563EB] to-[#38BDF8] origin-top"
                />
              </div>

              {STEPS.map((step, idx) => {
                const isActive = activeIndex === idx;
                const isPassed = idx < activeIndex;

                return (
                  <motion.div
                    key={step.number}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onClick={() => scrollToStep(idx)}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        scrollToStep(idx);
                      }
                    }}
                    className={`relative rounded-[24px] border p-6 sm:p-8 transition-all duration-500 cursor-pointer overflow-hidden ${
                      isActive
                        ? 'bg-white border-[#0A46A3] shadow-[0_26px_65px_-14px_rgba(10,70,163,0.18)] scale-[1.01]'
                        : isPassed
                          ? 'bg-white/85 border-[#CBD8EE] opacity-85'
                          : 'bg-white/65 border-[#DCE5F5] opacity-75 hover:opacity-100'
                    }`}
                  >
                    {/* Top Cobalt-to-Sky Active Accent Line */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0A46A3] via-[#2563EB] to-[#38BDF8] transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Spine Node Dot (exact center x=12px) */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[30px] sm:-left-[38px] top-8 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-[#0A46A3] ring-4 ring-[#DBEAFE] scale-110'
                          : isPassed
                            ? 'bg-[#0A46A3] text-white'
                            : 'bg-white border-2 border-[#B9C8DF]'
                      }`}
                    >
                      {isPassed ? (
                        <Check className="w-3 h-3 text-white stroke-[2.8]" />
                      ) : isActive ? (
                        <span className="w-2 h-2 rounded-full bg-white" />
                      ) : null}
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-serif text-[32px] sm:text-[36px] leading-none tabular-nums transition-colors duration-300 ${
                            isActive
                              ? 'text-[#0A46A3] font-semibold'
                              : isPassed
                                ? 'text-[#071636]'
                                : 'text-[#BCC9DF]'
                          }`}
                        >
                          {step.number}
                        </span>
                        <span
                          className={`text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full transition-colors ${
                            isActive
                              ? 'bg-[#071636] text-white'
                              : 'bg-[#EFF6FF] text-[#0A46A3]'
                          }`}
                        >
                          {step.stageTag}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] sm:text-[11.5px] font-medium transition-colors ${
                          isActive ? 'text-[#0A46A3] font-semibold' : 'text-slate-500'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-[#2563EB]' : 'text-[#0A46A3]/70'
                          }`}
                        />
                        {step.deliverable}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-[24px] sm:text-[30px] font-medium leading-snug text-[#071636]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-[14px] sm:text-[14.5px] leading-relaxed text-slate-600">
                      {step.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Lockup */}
            <div className="mt-10 pt-4 border-l-2 border-[#2563EB] pl-4 sm:ml-10">
              <p className="font-serif text-[15px] sm:text-[15.5px] font-medium text-[#071636]">
                Personal <span className="text-[#2563EB] mx-1">•</span> Business{' '}
                <span className="text-[#2563EB] mx-1">•</span> Home{' '}
                <span className="text-[#2563EB] mx-1">•</span> Loan Against Property
              </p>
              <p className="font-editorial italic text-[14px] sm:text-[14.5px] text-slate-500 mt-0.5">
                Banking and financial services under one roof.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

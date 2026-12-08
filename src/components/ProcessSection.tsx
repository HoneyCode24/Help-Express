import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';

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
  const [activeIndex, setActiveIndex] = useState<number>(0);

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
        <span className="font-serif uppercase tracking-[-0.03em] text-[13vw] leading-none bg-gradient-to-b from-[#163454]/[0.05] via-[#264D73]/[0.02] to-transparent bg-clip-text text-transparent whitespace-nowrap">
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
          <span className="hidden sm:inline">Selaqui &amp; Dehradun Desk · Since 2018</span>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative">
              {/* Ghost Architectural Stroke Layer */}
              <span
                aria-hidden="true"
                className="hidden sm:block pointer-events-none select-none absolute left-[2px] top-[2px] font-serif text-[38px] sm:text-[54px] xl:text-[64px] leading-[0.98] tracking-[-0.035em] font-medium text-transparent"
                style={{ WebkitTextStroke: '1px rgba(11, 77, 53, 0.14)' }}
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
                  className="font-serif text-[38px] sm:text-[54px] xl:text-[64px] leading-[0.98] tracking-[-0.035em] font-medium bg-gradient-to-br from-[#071121] via-[#102A43] to-[#0B4D35] bg-clip-text text-transparent pb-1"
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
                  className="font-editorial italic text-[38px] sm:text-[54px] xl:text-[64px] leading-[1.02] text-[#0B4D35] font-semibold"
                >
                  by your side<span className="text-[#D4A12A]">.</span>
                </motion.p>
                <svg
                  viewBox="0 0 210 12"
                  fill="none"
                  className="w-44 sm:w-56 h-3 mt-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M4 8.5C64 2.5 144 2.5 204 7.5"
                    stroke="#D4A12A"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div className="mt-6 flex items-stretch gap-3.5">
              <span className="w-[2px] bg-[#D4A12A] rounded-full shrink-0" />
              <p className="text-[15.5px] text-slate-700 leading-relaxed max-w-sm">
                Real people. Clear guidance. Support through every step.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenConsult('Talk to Our Team')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0B4D35] hover:bg-[#073826] text-white text-[14px] font-medium px-6 py-3.5 shadow-[0_14px_30px_rgba(11,77,53,0.22)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group overflow-hidden"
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
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-slate-600 hover:text-[#0B4D35] pl-4 border-l border-slate-300 cursor-pointer transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#0B4D35]" />
                <span>Selaqui, Dehradun</span>
              </button>
            </div>

            {/* Compact Firm Heritage Strip */}
            <div className="mt-10 pt-6 border-t border-slate-300/70 grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#0B1528] tabular-nums leading-none">
                  2018
                </p>
                <p className="mt-1 text-[11px] sm:text-[11.5px] text-slate-500">Serving Doon</p>
              </div>
              <div className="border-l border-slate-300/70 pl-4">
                <p className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#0B4D35] tabular-nums leading-none">
                  11
                </p>
                <p className="mt-1 text-[11px] sm:text-[11.5px] text-slate-500">Bank Desks</p>
              </div>
              <div className="border-l border-slate-300/70 pl-4">
                <p className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#9A7113] leading-none">
                  1 File
                </p>
                <p className="mt-1 text-[11px] sm:text-[11.5px] text-slate-500">Zero CIBIL Noise</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Vertical Stepped Journey Rail */}
          <div className="lg:col-span-7">
            <div className="relative pl-7 sm:pl-9 space-y-4">
              {/* Vertical Architectural Progress Spine (exact center x=10px) */}
              <div
                aria-hidden="true"
                className="absolute left-[9px] top-6 bottom-6 w-[2px] bg-[#D4DFEF]"
              >
                <motion.div
                  className="w-full bg-[#0B4D35] origin-top"
                  animate={{ height: `${((activeIndex + 1) / STEPS.length) * 100}%` }}
                  transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                />
              </div>

              {STEPS.map((step, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={step.number}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                    className={`relative rounded-[22px] border p-5 sm:p-7 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#073121] border-[#0B4D35] text-white shadow-[0_24px_55px_-12px_rgba(7,49,33,0.35)]'
                        : 'bg-white/95 border-[#D4DFEF] text-[#0B1528] hover:border-[#0B4D35]/35 shadow-[0_8px_24px_rgba(11,21,40,0.03)]'
                    }`}
                  >
                    {/* Spine Node Dot (exact center x=10px) */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] sm:-left-[33px] top-7 sm:top-8 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'bg-[#D4A12A] border-[#073121] scale-125'
                          : idx < activeIndex
                            ? 'bg-[#0B4D35] border-white'
                            : 'bg-white border-[#B9C8DF]'
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-serif text-[28px] sm:text-[30px] leading-none tabular-nums ${
                            isActive ? 'text-[#E6C36A]' : 'text-[#BCC9DF]'
                          }`}
                        >
                          {step.number}
                        </span>
                        <span
                          className={`text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full ${
                            isActive
                              ? 'bg-white/10 text-[#F3D17A] border border-[#E6C36A]/30'
                              : 'bg-[#EEF4FD] text-slate-600'
                          }`}
                        >
                          {step.stageTag}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] sm:text-[11.5px] font-medium ${
                          isActive ? 'text-emerald-200' : 'text-slate-500'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-[#D4A12A]' : 'text-[#0B4D35]'
                          }`}
                        />
                        {step.deliverable}
                      </span>
                    </div>

                    <h3
                      className={`mt-3 font-serif text-[23px] sm:text-[28px] font-medium leading-snug ${
                        isActive ? 'text-white' : 'text-[#0B1528]'
                      }`}
                    >
                      {step.title}
                    </h3>

                    <p
                      className={`mt-2 text-[13.5px] sm:text-[14px] leading-relaxed ${
                        isActive ? 'text-emerald-100/85' : 'text-slate-600'
                      }`}
                    >
                      {step.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Lockup */}
            <div className="mt-10 pt-4 border-l-2 border-[#D4A12A] pl-4 sm:ml-9">
              <p className="font-serif text-[15px] sm:text-[15.5px] font-medium text-[#0B1528]">
                Personal <span className="text-[#D4A12A] mx-1">•</span> Business{' '}
                <span className="text-[#D4A12A] mx-1">•</span> Home{' '}
                <span className="text-[#D4A12A] mx-1">•</span> Loan Against Property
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

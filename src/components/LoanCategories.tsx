import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, FileText, Handshake, UserCheck } from 'lucide-react';
import { LOAN_CHAPTERS, type LoanChapter } from '../data/loansData';

interface LoanCategoriesProps {
  selectedProductId: string;
  onSimulateProduct: (chapter: LoanChapter) => void;
  onConsultProduct: (chapter: LoanChapter) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CHAPTER_PARTNERS: Record<string, string[]> = {
  'personal-loan': ['IDFC FIRST', 'Tata Capital', 'Finnable', 'Axis Bank'],
  'business-loan': ['SMFG', 'Chola', 'Piramal', 'IDFC FIRST'],
  'home-loan': ['PNB', 'ICICI HFC', 'Kotak', 'Axis Bank'],
  lap: ['Kotak', 'Tata Capital', 'Chola', 'Piramal'],
};

const SHORT_PILL_LABEL: Record<string, string> = {
  'personal-loan': 'Personal',
  'business-loan': 'Business',
  'home-loan': 'Home',
  lap: 'LAP',
};

/**
 * Subtle 2D architectural line-art watermark in Cobalt & Electric Sapphire.
 */
const ChapterBlueprintMotif: React.FC<{ id: string }> = ({ id }) => {
  const stroke = 'rgba(10, 70, 163, 0.085)';
  const accent = 'rgba(37, 99, 235, 0.18)';
  switch (id) {
    case 'personal-loan':
      return (
        <svg viewBox="0 0 200 200" fill="none" className="w-44 h-44">
          <circle cx="115" cy="115" r="70" stroke={stroke} strokeWidth="1.2" />
          <circle cx="92" cy="92" r="46" stroke={stroke} strokeWidth="1.2" />
          <circle cx="132" cy="132" r="24" stroke={accent} strokeWidth="1.2" />
        </svg>
      );
    case 'business-loan':
      return (
        <svg viewBox="0 0 200 200" fill="none" className="w-44 h-44">
          <rect x="30" y="122" width="28" height="54" stroke={stroke} strokeWidth="1.2" />
          <rect x="74" y="88" width="28" height="88" stroke={stroke} strokeWidth="1.2" />
          <rect x="118" y="48" width="28" height="128" stroke={stroke} strokeWidth="1.2" />
          <path d="M24 104 L88 64 L156 26" stroke={accent} strokeWidth="1.2" strokeDasharray="4 4" />
        </svg>
      );
    case 'home-loan':
      return (
        <svg viewBox="0 0 200 200" fill="none" className="w-44 h-44">
          <path d="M26 102 L102 36 L178 102" stroke={stroke} strokeWidth="1.2" />
          <rect x="46" y="102" width="112" height="76" stroke={stroke} strokeWidth="1.2" />
          <rect x="86" y="132" width="32" height="46" stroke={accent} strokeWidth="1.2" />
          <line x1="16" y1="178" x2="186" y2="178" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 200 200" fill="none" className="w-44 h-44">
          <polygon points="100,28 170,68 100,108 30,68" stroke={stroke} strokeWidth="1.2" />
          <polygon points="100,60 170,100 100,140 30,100" stroke={accent} strokeWidth="1.2" />
          <polygon points="100,92 170,132 100,172 30,132" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
  }
};

export const LoanCategories: React.FC<LoanCategoriesProps> = ({
  selectedProductId,
  onSimulateProduct,
  onConsultProduct,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeId = selectedId ?? selectedProductId ?? 'home-loan';
  const activeChapter =
    LOAN_CHAPTERS.find((c) => c.id === activeId) ?? LOAN_CHAPTERS[2];

  const pillars = [
    {
      numeral: 'I.',
      icon: <UserCheck className="w-4 h-4" />,
      title: 'Personal guidance',
      detail: 'Dedicated Selaqui advisor matched to your profile from day one.',
    },
    {
      numeral: 'II.',
      icon: <FileText className="w-4 h-4" />,
      title: 'Document support',
      detail: 'Doorstep KYC, income & property file structuring across Dehradun.',
    },
    {
      numeral: 'III.',
      icon: <Handshake className="w-4 h-4" />,
      title: 'Regular follow-up',
      detail: 'Direct credit & legal desk tracking right through final disbursal.',
    },
  ];

  return (
    <section
      id="loans"
      className="py-20 sm:py-28 lg:py-32 bg-ice-atmosphere relative overflow-x-clip"
    >
      {/* Blended Atmospheric Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:flex items-center justify-center absolute inset-x-0 top-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
      >
        <span className="font-serif uppercase tracking-[-0.03em] text-[13vw] leading-none bg-gradient-to-b from-[#0A46A3]/[0.055] via-[#2563EB]/[0.02] to-transparent bg-clip-text text-transparent whitespace-nowrap">
          Portfolio
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Architectural Index Rule */}
        <div className="flex items-center justify-between border-b border-slate-900/10 pb-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          <span>02 / Loan Verticals</span>
          <span className="hidden sm:inline">4 Specialized Desks · 11 Partner Banks</span>
        </div>

        {/* Editorial Headline Lockup */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none select-none absolute left-[2px] top-[2px] font-serif text-[38px] sm:text-[58px] lg:text-[72px] leading-[0.98] tracking-[-0.035em] font-medium text-transparent"
              style={{ WebkitTextStroke: '1px rgba(10, 70, 163, 0.14)' }}
            >
              A Loan for
            </span>
            <div className="overflow-hidden relative">
              <motion.h2
                initial={{ y: '105%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                className="font-serif text-[38px] sm:text-[58px] lg:text-[72px] leading-[0.98] tracking-[-0.035em] font-medium bg-gradient-to-br from-[#071636] via-[#0B2D6E] to-[#0A46A3] bg-clip-text text-transparent pb-1"
              >
                A Loan for{' '}
                <span className="font-editorial italic text-[#0A46A3] font-semibold relative inline-block">
                  every chapter<span className="text-[#2563EB]">.</span>
                  <svg
                    viewBox="0 0 220 12"
                    fill="none"
                    className="w-full h-3 mt-0.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 8.5C64 2.5 148 2.5 214 7.5"
                      stroke="#2563EB"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </motion.h2>
            </div>
          </div>

          <p className="text-[15px] sm:text-[16px] text-slate-600 max-w-md leading-relaxed lg:pb-3">
            From personal milestones to bigger plans, select a chapter to compare rates,
            limits, and partner banks.
          </p>
        </div>

        {/* MOBILE / TABLET 2x2 SEGMENTED CHAPTER SELECTOR (<lg) */}
        <div className="mt-7 lg:hidden grid grid-cols-2 gap-2.5">
          {LOAN_CHAPTERS.map((chapter) => {
            const isActive = activeId === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setSelectedId(chapter.id)}
                className={`text-left px-3.5 py-3 rounded-2xl transition-all cursor-pointer border flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#071636] border-[#071636] text-white shadow-md'
                    : 'bg-white border-[#D4DFEF] text-[#071636]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`font-serif text-sm font-semibold tabular-nums ${
                      isActive ? 'text-[#7DD3FC]' : 'text-slate-400'
                    }`}
                  >
                    {chapter.number}
                  </span>
                  <span
                    className={`text-[10.5px] font-bold tabular-nums ${
                      isActive ? 'text-blue-100' : 'text-[#0A46A3]'
                    }`}
                  >
                    {chapter.startingRate}+
                  </span>
                </div>
                <span className="mt-1 font-serif text-[17px] font-medium leading-tight">
                  {SHORT_PILL_LABEL[chapter.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* MAIN ASYMMETRIC LIGHT EDITORIAL WORKSPACE */}
        <div className="mt-6 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT: Clean Interactive Architectural Chapter Ledger */}
          <div className="hidden lg:flex lg:col-span-5 flex-col justify-between divide-y divide-[#D4DFEF] border-y border-[#D4DFEF]">
            {LOAN_CHAPTERS.map((chapter) => {
              const isActive = activeId === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onMouseEnter={() => setSelectedId(chapter.id)}
                  onClick={() => setSelectedId(chapter.id)}
                  className={`group relative w-full text-left py-6 px-5 transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                    isActive ? 'bg-white/95' : 'hover:bg-white/55'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="chapter-active-bar"
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#0A46A3]"
                    />
                  )}

                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-serif text-[26px] leading-none tabular-nums transition-colors ${
                        isActive
                          ? 'text-[#0A46A3] font-semibold'
                          : 'text-[#BCC9DF] group-hover:text-slate-500'
                      }`}
                    >
                      {chapter.number}
                    </span>
                    <div>
                      <h3
                        className={`font-serif text-[26px] leading-tight tracking-[-0.015em] transition-colors ${
                          isActive
                            ? 'text-[#071636] font-semibold'
                            : 'text-slate-600 group-hover:text-[#071636]'
                        }`}
                      >
                        {chapter.titleLine1} {chapter.titleLine2}
                      </h3>
                      <p className="mt-1 text-[12.5px] text-slate-500 line-clamp-1">
                        {chapter.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-3">
                    <span
                      className={`text-[11.5px] font-semibold tabular-nums px-2.5 py-1 rounded-full transition-colors ${
                        isActive
                          ? 'bg-[#EFF6FF] text-[#0A46A3]'
                          : 'bg-white/80 text-slate-500 border border-[#E2EAF6]'
                      }`}
                    >
                      {chapter.startingRate}+
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-all duration-200 ${
                        isActive
                          ? 'text-[#0A46A3] translate-x-0.5'
                          : 'text-slate-300 group-hover:text-slate-600'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Crisp Light Flagship Loan Dossier Canvas */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeChapter.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                className="relative h-full rounded-[24px] sm:rounded-[26px] bg-white border border-[#D4DFEF] shadow-[0_24px_65px_-14px_rgba(7,22,54,0.09)] p-5 sm:p-10 flex flex-col justify-between overflow-hidden"
              >
                {/* Cobalt-to-Sapphire Tech Accent Rule */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-[#0A46A3] via-[#3B82F6] to-transparent"
                />

                {/* 2D Architectural Blueprint Watermark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 -right-2 sm:top-4 sm:right-4 opacity-90"
                >
                  <ChapterBlueprintMotif id={activeChapter.id} />
                </div>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                      Chapter {activeChapter.number} · {activeChapter.turnaround} Sanction
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-[34px] sm:text-[44px] leading-[1.02] tracking-[-0.025em] text-[#071636] font-medium">
                    {activeChapter.titleLine1}{' '}
                    <span className="font-editorial italic text-[#0A46A3] font-semibold">
                      {activeChapter.titleLine2}
                    </span>
                  </h3>

                  <p className="mt-3 text-[15px] text-slate-600 leading-relaxed max-w-xl">
                    {activeChapter.description}
                  </p>

                  {/* 3-Column Crisp Light Metrics Strip (stays 3-col on mobile) */}
                  <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-4 rounded-2xl bg-[#F5F8FF] border border-[#E2EAF7] p-3.5 sm:p-5">
                    <div>
                      <p className="text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                        Starting ROI
                      </p>
                      <p className="mt-1 font-serif text-[18px] sm:text-[26px] font-semibold text-[#0A46A3] tabular-nums leading-none">
                        {activeChapter.startingRate}
                        <span className="font-sans text-[10px] sm:text-xs font-normal text-slate-500 hidden sm:inline">
                          {' '}
                          p.a.*
                        </span>
                      </p>
                    </div>

                    <div className="border-l border-[#DCE5F2] pl-2.5 sm:pl-4">
                      <p className="text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                        Max Limit
                      </p>
                      <p className="mt-1 font-serif text-[18px] sm:text-[26px] font-semibold text-[#071636] tabular-nums leading-none">
                        {activeChapter.maxFunding}
                      </p>
                    </div>

                    <div className="border-l border-[#DCE5F2] pl-2.5 sm:pl-4">
                      <p className="text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                        Sanction
                      </p>
                      <p className="mt-1 font-serif text-[18px] sm:text-[26px] font-semibold text-[#2563EB] tabular-nums leading-none">
                        {activeChapter.turnaround}
                      </p>
                    </div>
                  </div>

                  {/* Key Highlights & Partner Banks */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <ul className="space-y-2.5">
                      {activeChapter.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] text-slate-700"
                        >
                          <span className="w-4 h-4 rounded-full bg-[#EFF6FF] text-[#0A46A3] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5 stroke-[2.6]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="sm:border-l sm:border-slate-100 sm:pl-6">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Top Lending Desks
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {(CHAPTER_PARTNERS[activeChapter.id] ?? []).map((bank) => (
                          <span
                            key={bank}
                            className="px-2.5 py-1 rounded-full bg-[#F5F8FF] border border-[#DCE5F5] text-[11.5px] font-semibold text-[#071636]"
                          >
                            {bank}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="relative z-10 mt-7 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => onSimulateProduct(activeChapter)}
                      className="justify-center inline-flex items-center gap-2 rounded-full bg-[#0A46A3] hover:bg-[#07357D] text-white text-[13px] sm:text-[13.5px] font-medium px-4 sm:px-6 py-3 shadow-[0_12px_26px_rgba(10,70,163,0.24)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group overflow-hidden"
                    >
                      <span>Simulate EMI</span>
                      <span className="relative w-3.5 h-3.5 overflow-hidden hidden sm:inline-flex items-center justify-center">
                        <ArrowRight className="w-3.5 h-3.5 absolute transition-transform duration-300 group-hover:translate-x-4" />
                        <ArrowRight className="w-3.5 h-3.5 absolute -translate-x-4 transition-transform duration-300 group-hover:translate-x-0" />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onConsultProduct(activeChapter)}
                      className="justify-center inline-flex items-center rounded-full border border-[#CBD6EA] bg-white hover:border-[#0A46A3] text-[#071636] text-[13px] sm:text-[13.5px] font-semibold px-4 sm:px-5 py-3 transition-colors cursor-pointer"
                    >
                      Check Eligibility
                    </button>
                  </div>

                  <span className="text-[11px] text-slate-400 text-center sm:text-right">
                    *Rates vary by CIBIL &amp; profile
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Architectural 3-Pillar Support Spec Rail */}
        <div className="mt-14 border-y border-slate-300/70 py-7 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-slate-300/70">
          {pillars.map((pillar) => (
            <div
              key={pillar.numeral}
              className="md:px-8 first:md:pl-0 last:md:pr-0 flex items-start gap-3.5"
            >
              <span className="font-serif italic text-[18px] text-[#2563EB] leading-none mt-1">
                {pillar.numeral}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2 text-[#071636] font-semibold text-[14.5px]">
                  <span className="text-[#0A46A3]">{pillar.icon}</span>
                  <span>{pillar.title}</span>
                </div>
                <p className="mt-1 text-[13px] text-slate-600 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

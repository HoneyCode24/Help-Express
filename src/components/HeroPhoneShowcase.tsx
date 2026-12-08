import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, TrendingDown } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { LOAN_CHAPTERS, type LoanChapter } from '../data/loansData';

interface HeroPhoneShowcaseProps {
  selectedProductId: string;
  onSelectChapter: (chapter: LoanChapter) => void;
  onCheckEligibility: () => void;
}

interface LoanGraphSpec {
  tabLabel: string;
  bestRate: string;
  savingsTag: string;
  subtitle: string;
  avgRateLabel: string;
  hePath: string;
  heArea: string;
  marketPath: string;
  topBanks: { code: string; name: string; rate: string; turnaround: string }[];
}

const LOAN_GRAPH_DATA: Record<string, LoanGraphSpec> = {
  'personal-loan': {
    tabLabel: 'Personal',
    bestRate: '10.49%',
    savingsTag: 'Save up to 1.8% ROI',
    subtitle: 'Unsecured Personal Credit · 11 Lenders',
    avgRateLabel: 'Avg. 12.75%',
    marketPath: 'M 10 26 C 75 24, 150 28, 290 22',
    hePath: 'M 10 30 C 75 44, 165 66, 290 78',
    heArea: 'M 10 30 C 75 44, 165 66, 290 78 L 290 96 L 10 96 Z',
    topBanks: [
      { code: 'IDFC', name: 'IDFC FIRST', rate: '10.49%', turnaround: '24–48h' },
      { code: 'TATA', name: 'Tata Capital', rate: '10.99%', turnaround: '48h' },
    ],
  },
  'business-loan': {
    tabLabel: 'Business',
    bestRate: '11.25%',
    savingsTag: 'GST & Cashflow Matched',
    subtitle: 'MSME & Working Capital · Selaqui Desk',
    avgRateLabel: 'Avg. 14.20%',
    marketPath: 'M 10 24 C 85 20, 175 26, 290 20',
    hePath: 'M 10 28 C 80 48, 170 68, 290 80',
    heArea: 'M 10 28 C 80 48, 170 68, 290 80 L 290 96 L 10 96 Z',
    topBanks: [
      { code: 'SMFG', name: 'SMFG Credit', rate: '11.25%', turnaround: '48h' },
      { code: 'CHOL', name: 'Chola MSME', rate: '11.75%', turnaround: '72h' },
    ],
  },
  'home-loan': {
    tabLabel: 'Home',
    bestRate: '8.40%',
    savingsTag: 'Save ₹4.2L+ Over Tenure',
    subtitle: 'Housing & Balance Transfer · Max LTV',
    avgRateLabel: 'Avg. 9.65%',
    marketPath: 'M 10 28 C 90 26, 170 29, 290 25',
    hePath: 'M 10 32 C 80 54, 165 72, 290 84',
    heArea: 'M 10 32 C 80 54, 165 72, 290 84 L 290 96 L 10 96 Z',
    topBanks: [
      { code: 'PNB', name: 'Punjab National', rate: '8.40%', turnaround: '5–7d' },
      { code: 'ICICI', name: 'ICICI HFC', rate: '8.75%', turnaround: '3–5d' },
    ],
  },
  lap: {
    tabLabel: 'LAP',
    bestRate: '9.25%',
    savingsTag: 'Up to 75% Property LTV',
    subtitle: 'Loan Against Property · Low Outflow',
    avgRateLabel: 'Avg. 11.40%',
    marketPath: 'M 10 25 C 85 22, 180 27, 290 22',
    hePath: 'M 10 30 C 85 50, 170 69, 290 82',
    heArea: 'M 10 30 C 85 50, 170 69, 290 82 L 290 96 L 10 96 Z',
    topBanks: [
      { code: 'KOT', name: 'Kotak Mahindra', rate: '9.25%', turnaround: '72h' },
      { code: 'AXIS', name: 'Axis Bank', rate: '9.45%', turnaround: '72h' },
    ],
  },
};

/**
 * Luxury Tech Cobalt & Midnight Sapphire iPhone showcase displaying
 * live matched loan rates and 11-bank interest-savings curve.
 */
export const HeroPhoneShowcase: React.FC<HeroPhoneShowcaseProps> = ({
  selectedProductId,
  onSelectChapter,
  onCheckEligibility,
}) => {
  const activeSpec =
    LOAN_GRAPH_DATA[selectedProductId] ?? LOAN_GRAPH_DATA['home-loan'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
      className="relative w-full max-w-[364px] sm:max-w-[388px]"
    >
      {/* Space-Grade Brushed Titanium iPhone Frame */}
      <div className="relative rounded-[46px] p-[9px] bg-gradient-to-b from-[#2A3346] via-[#0B1120] to-[#1D2638] shadow-[0_38px_90px_-14px_rgba(7,22,54,0.42),0_0_0_1px_rgba(255,255,255,0.35)_inset]">
        {/* Side Hardware Buttons */}
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-24 w-[2.5px] h-7 rounded-l-full bg-slate-500"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-36 w-[2.5px] h-11 rounded-l-full bg-slate-500"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2.5px] top-32 w-[2.5px] h-14 rounded-r-full bg-slate-500"
        />

        {/* Crisp High-Contrast Inner Display */}
        <div className="relative rounded-[38px] bg-white overflow-hidden">
          {/* Midnight Sapphire Luxury-Tech Header Band */}
          <div className="bg-gradient-to-br from-[#071636] via-[#0A2558] to-[#0A46A3] text-white px-6 pt-3 pb-3.5">
            {/* Status Bar + Dynamic Island */}
            <div className="flex items-center justify-between pb-2.5">
              <span className="text-[10.5px] font-semibold text-white/90 tabular-nums">
                9:41
              </span>
              <div className="w-[104px] h-[24px] rounded-full bg-[#030711] flex items-center justify-end px-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#131D33] ring-1 ring-white/10" />
              </div>
              <div className="flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-white/80" />
                <span className="w-3 h-1.5 rounded-[2px] border border-white/80 p-[1px] flex">
                  <span className="w-full h-full bg-[#60A5FA] rounded-[1px]" />
                </span>
              </div>
            </div>

            {/* App Top Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-white flex items-center justify-center shadow-xs">
                  <BrandMark size={15} />
                </div>
                <span className="font-serif text-[15px] font-semibold text-white tracking-tight">
                  Help Express
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-[#60A5FA]/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#BAE6FD]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                11 Banks Live
              </span>
            </div>

            {/* Loan Vertical Switcher */}
            <div
              role="tablist"
              aria-label="Loan verticals"
              className="mt-3.5 grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#040E24]/70 border border-white/10"
            >
              {LOAN_CHAPTERS.map((chapter) => {
                const active = selectedProductId === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => onSelectChapter(chapter)}
                    className={`py-1.5 rounded-lg text-[10.5px] font-semibold transition-all duration-150 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0A46A3] shadow-sm'
                        : 'text-blue-100/80 hover:text-white'
                    }`}
                  >
                    {LOAN_GRAPH_DATA[chapter.id]?.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pure-White High-Contrast Rate & Graph Body */}
          <div className="px-6 pt-4 pb-4 bg-white">
            {/* Best Matched ROI + Savings Pill */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Best Matched ROI
                </p>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-serif text-[34px] font-bold text-[#071636] tabular-nums leading-none tracking-tight">
                    {activeSpec.bestRate}
                  </span>
                  <span className="text-[12px] font-semibold text-slate-500">
                    p.a.*
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] border border-[#2563EB]/25 px-2.5 py-1 text-[10.5px] font-bold text-[#0A46A3]">
                <TrendingDown className="w-3 h-3 text-[#2563EB]" />
                {activeSpec.savingsTag}
              </span>
            </div>

            <p className="mt-1 text-[11px] font-medium text-slate-500">
              {activeSpec.subtitle}
            </p>

            {/* 2D Cobalt Interest Cost Curve Graph */}
            <div className="mt-3.5 rounded-2xl bg-[#F5F8FF] border border-[#DCE5F5] p-3">
              <div className="flex items-center justify-between text-[9.5px] font-semibold mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <span className="w-3 border-t-2 border-dashed border-slate-400" />
                  Walk-in ({activeSpec.avgRateLabel})
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#0A46A3]">
                  <span className="w-2 h-2 rounded-full bg-[#0A46A3]" />
                  Help Express Match
                </span>
              </div>

              <svg
                viewBox="0 0 300 100"
                className="w-full h-[94px] overflow-visible"
                aria-label="Interest savings curve comparing walk-in rate vs Help Express 11-bank match"
              >
                <defs>
                  <linearGradient id="he-cobalt-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                <line x1="8" y1="24" x2="292" y2="24" stroke="#DCE5F5" strokeWidth="1" />
                <line x1="8" y1="56" x2="292" y2="56" stroke="#DCE5F5" strokeWidth="1" />
                <line x1="8" y1="88" x2="292" y2="88" stroke="#DCE5F5" strokeWidth="1" />

                <motion.path
                  key={`mkt-${selectedProductId}`}
                  d={activeSpec.marketPath}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0.4, opacity: 0.5 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.55 }}
                />

                <motion.path
                  key={`area-${selectedProductId}`}
                  d={activeSpec.heArea}
                  fill="url(#he-cobalt-grad)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45 }}
                />
                <motion.path
                  key={`line-${selectedProductId}`}
                  d={activeSpec.hePath}
                  fill="none"
                  stroke="#0A46A3"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.25 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                />

                <circle cx="10" cy="30" r="3.5" fill="#3B82F6" />
                <circle
                  cx="290"
                  cy={activeSpec.hePath.slice(-2)}
                  r="4.5"
                  fill="#0A46A3"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              </svg>

              <div className="mt-1 flex items-center justify-between text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                <span>1 Inquiry</span>
                <span>11 Banks Screened</span>
                <span>Sanctioned</span>
              </div>
            </div>

            {/* Live Matched Lender Snapshot */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              {activeSpec.topBanks.map((bank) => (
                <div
                  key={bank.code}
                  className="rounded-xl bg-[#F8FAFF] border border-[#E2EAF7] px-3 py-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#0A46A3] tracking-tight">
                      {bank.code}
                    </span>
                    <span className="text-[9.5px] font-semibold text-slate-500 tabular-nums">
                      {bank.turnaround}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-600 truncate">
                    {bank.name}
                  </p>
                  <p className="text-[13px] font-bold text-[#071636] tabular-nums">
                    {bank.rate}{' '}
                    <span className="text-[9.5px] font-normal text-slate-500">onwards</span>
                  </p>
                </div>
              ))}
            </div>

            {/* Midnight Sapphire Luxury-Tech Action Dock */}
            <div className="mt-3.5 rounded-2xl bg-[#071636] text-white p-3.5 shadow-[0_12px_28px_rgba(7,22,54,0.22)]">
              <div className="flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#7DD3FC] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  CIBIL-Safe Single Screening
                </span>
                <span className="text-blue-200/75 font-medium">11 Desks</span>
              </div>

              <button
                type="button"
                onClick={onCheckEligibility}
                className="mt-2.5 w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0A46A3] hover:from-[#1D4ED8] hover:to-[#07357D] text-white text-[12.5px] font-bold flex items-center justify-center gap-2 border border-white/15 transition-all cursor-pointer group overflow-hidden"
              >
                <span>Compare My Loan Offers</span>
                <span className="relative w-3.5 h-3.5 overflow-hidden inline-flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 absolute transition-transform duration-300 group-hover:translate-x-4" />
                  <ArrowRight className="w-3.5 h-3.5 absolute -translate-x-4 transition-transform duration-300 group-hover:translate-x-0" />
                </span>
              </button>
            </div>
          </div>

          {/* Solid Home Indicator */}
          <div className="pb-2.5 pt-0.5 bg-white flex justify-center">
            <div className="w-24 h-1 rounded-full bg-slate-900/25" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

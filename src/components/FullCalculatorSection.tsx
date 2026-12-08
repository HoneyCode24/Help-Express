import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BarChart3, CalendarRange, Sparkles } from 'lucide-react';
import { LOAN_CHAPTERS } from '../data/loansData';
import {
  calculateEmi,
  calculateYearlySchedule,
  formatCompactINR,
  formatINR,
} from '../utils/emi';

interface FullCalculatorSectionProps {
  amount: number;
  tenureMonths: number;
  annualRate: number;
  selectedProductId: string;
  onAmountChange: (val: number) => void;
  onTenureChange: (months: number) => void;
  onRateChange: (rate: number) => void;
  onSelectProduct: (productId: string) => void;
  onTalkToExpert: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const AMOUNT_PRESETS = [
  { label: '₹5L', value: 500_000 },
  { label: '₹15L', value: 1_500_000 },
  { label: '₹35L', value: 3_500_000 },
  { label: '₹75L', value: 7_500_000 },
  { label: '₹1Cr', value: 10_000_000 },
];

const RATE_PRESETS = [8.5, 10.5, 12.0, 14.5];
const TENURE_PRESETS = [1, 3, 5, 10, 20, 30];

export const FullCalculatorSection: React.FC<FullCalculatorSectionProps> = ({
  amount,
  tenureMonths,
  annualRate,
  selectedProductId,
  onAmountChange,
  onTenureChange,
  onRateChange,
  onSelectProduct,
  onTalkToExpert,
}) => {
  const [activeView, setActiveView] = useState<'breakdown' | 'schedule'>('breakdown');

  const emi = useMemo(
    () => calculateEmi(amount, annualRate, tenureMonths),
    [amount, annualRate, tenureMonths]
  );

  const clampedAmount = Math.min(Math.max(amount, 50_000), 10_000_000);
  const tenureYears = Math.max(1, Math.round(tenureMonths / 12));

  const schedule = useMemo(
    () => calculateYearlySchedule(clampedAmount, annualRate, tenureYears * 12),
    [clampedAmount, annualRate, tenureYears]
  );

  // Sample up to 5 clean milestone rows for the Schedule tab
  const milestoneRows = useMemo(() => {
    if (schedule.length <= 5) return schedule;
    const indices = [
      0,
      Math.floor(schedule.length * 0.25),
      Math.floor(schedule.length * 0.5),
      Math.floor(schedule.length * 0.75),
      schedule.length - 1,
    ];
    const unique = Array.from(new Set(indices));
    return unique.map((i) => schedule[i]);
  }, [schedule]);

  // Real SVG coordinates derived from the amortization curve
  const balanceCurve = useMemo(() => {
    if (schedule.length === 0) {
      return { balancePath: 'M 8 12 L 292 78', balanceArea: 'M 8 12 L 292 78 L 292 84 L 8 84 Z' };
    }
    const pts = [
      { x: 8, y: 12 },
      ...schedule.map((row, idx) => {
        const x = 8 + ((idx + 1) / schedule.length) * 284;
        const y = 12 + (1 - row.closingBalance / clampedAmount) * 66;
        return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
      }),
    ];
    const balancePath = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
      .join(' ');
    const balanceArea = `${balancePath} L 292 84 L 8 84 Z`;
    return { balancePath, balanceArea };
  }, [schedule, clampedAmount]);

  const amountPercent = ((clampedAmount - 50_000) / (10_000_000 - 50_000)) * 100;
  const ratePercent = ((annualRate - 8) / (20 - 8)) * 100;
  const tenurePercent = ((tenureYears - 1) / (30 - 1)) * 100;

  return (
    <section
      id="calculator"
      className="py-20 sm:py-28 lg:py-32 bg-ice-atmosphere border-t border-slate-200/60 relative overflow-x-clip"
    >
      {/* Subtle Architectural Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:flex items-center justify-center absolute inset-x-0 top-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
      >
        <span className="font-serif uppercase tracking-[-0.03em] text-[13vw] leading-none bg-gradient-to-b from-[#0A46A3]/[0.05] via-[#2563EB]/[0.02] to-transparent bg-clip-text text-transparent whitespace-nowrap">
          Clarity
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Architectural Index Rule */}
        <div className="flex items-center justify-between border-b border-slate-900/10 pb-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          <span>03 / Precision EMI Workbench</span>
          <span className="hidden sm:inline">Live Amortization &amp; Repayment Console</span>
        </div>

        {/* Centered-to-Split Header Row */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '105%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                className="font-serif text-[38px] sm:text-[54px] xl:text-[64px] leading-[0.98] tracking-[-0.035em] font-medium bg-gradient-to-br from-[#071636] via-[#0B2D6E] to-[#0A46A3] bg-clip-text text-transparent pb-1"
              >
                Smarter loans,{' '}
                <span className="font-editorial italic text-[#0A46A3] font-semibold">
                  better decisions<span className="text-[#2563EB]">.</span>
                </span>
              </motion.h2>
            </div>
          </div>

          <p className="text-[14.5px] sm:text-[15.5px] text-slate-600 max-w-md leading-relaxed lg:pb-2">
            Calibrate loan amount, interest rate, and tenure to inspect your monthly
            outflow and real year-by-year payoff schedule.
          </p>
        </div>

        {/* UNIFIED LUXURY-TECH WORKBENCH CONSOLE */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="mt-8 sm:mt-10 rounded-[24px] sm:rounded-[28px] bg-white border border-[#D4DFEF] shadow-[0_28px_80px_-16px_rgba(7,22,54,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* MOBILE LIVE EMI HEADER STRIP (instant slider feedback on <lg) */}
          <div className="lg:hidden bg-gradient-to-r from-[#071636] to-[#0A46A3] text-white px-5 py-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#7DD3FC]">
                Est. Monthly EMI
              </p>
              <p className="mt-0.5 font-serif text-[28px] font-semibold text-white tabular-nums leading-none">
                {formatINR(emi.monthlyEmi)}
                <span className="font-sans text-[11px] font-normal text-blue-200/80">
                  {' '}
                  /mo
                </span>
              </p>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-[10px] text-blue-200/80">Principal {emi.principalPercentage}%</p>
              <p className="text-[12px] font-semibold text-[#7DD3FC]">
                Total {formatCompactINR(emi.totalPayment)}
              </p>
            </div>
          </div>

          {/* LEFT WORKBENCH: Precision Input Deck */}
          <div className="lg:col-span-6 p-5 sm:p-9 lg:p-10 flex flex-col justify-between bg-white">
            <div>
              {/* Loan Purpose Segmented Switcher */}
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Loan Preset
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0A46A3]">
                  <Sparkles className="w-3 h-3" />
                  Synced with Hero
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-[#F4F7FC] border border-[#E2EAF7]">
                {LOAN_CHAPTERS.map((ch) => {
                  const active = selectedProductId === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onSelectProduct(ch.id)}
                      className={`py-2 px-2.5 rounded-xl text-[11.5px] font-semibold transition-all cursor-pointer truncate ${
                        active
                          ? 'bg-[#071636] text-white shadow-sm'
                          : 'text-slate-600 hover:text-[#071636]'
                      }`}
                    >
                      {ch.id === 'lap' ? 'LAP' : ch.titleLine1}
                    </button>
                  );
                })}
              </div>

              {/* 1. LOAN AMOUNT CONTROL */}
              <div className="mt-8">
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="calc-amount"
                    className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500"
                  >
                    Loan Amount
                  </label>
                  <span className="font-serif text-[26px] sm:text-[30px] font-semibold text-[#071636] tabular-nums leading-none">
                    {formatINR(clampedAmount)}
                  </span>
                </div>

                <input
                  id="calc-amount"
                  type="range"
                  min={50_000}
                  max={10_000_000}
                  step={50_000}
                  value={clampedAmount}
                  onChange={(e) => onAmountChange(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #0A46A3 0%, #0A46A3 ${amountPercent}%, #DCE5F5 ${amountPercent}%, #DCE5F5 100%)`,
                  }}
                  className="he-slider mt-3.5"
                />

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {AMOUNT_PRESETS.map((preset) => {
                    const selected = clampedAmount === preset.value;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => onAmountChange(preset.value)}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold tabular-nums transition-colors cursor-pointer border ${
                          selected
                            ? 'bg-[#EFF6FF] border-[#0A46A3] text-[#0A46A3]'
                            : 'bg-[#F8FAFF] border-[#E2EAF7] text-slate-500 hover:text-[#071636]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. INTEREST RATE CONTROL */}
              <div className="mt-7 pt-6 border-t border-slate-100">
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="calc-rate"
                    className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500"
                  >
                    Interest Rate (p.a.)
                  </label>
                  <span className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#0A46A3] tabular-nums leading-none">
                    {annualRate.toFixed(2).replace(/\.00$/, '')}%
                  </span>
                </div>

                <input
                  id="calc-rate"
                  type="range"
                  min={8}
                  max={20}
                  step={0.25}
                  value={annualRate}
                  onChange={(e) => onRateChange(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #2563EB 0%, #2563EB ${ratePercent}%, #DCE5F5 ${ratePercent}%, #DCE5F5 100%)`,
                  }}
                  className="he-slider mt-3.5"
                />

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {RATE_PRESETS.map((rateVal) => {
                    const selected = Math.abs(annualRate - rateVal) < 0.05;
                    return (
                      <button
                        key={rateVal}
                        type="button"
                        onClick={() => onRateChange(rateVal)}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold tabular-nums transition-colors cursor-pointer border ${
                          selected
                            ? 'bg-[#EFF6FF] border-[#2563EB] text-[#0A46A3]'
                            : 'bg-[#F8FAFF] border-[#E2EAF7] text-slate-500 hover:text-[#071636]'
                        }`}
                      >
                        {rateVal}%
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. TENURE CONTROL */}
              <div className="mt-7 pt-6 border-t border-slate-100">
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="calc-tenure"
                    className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500"
                  >
                    Repayment Tenure
                  </label>
                  <span className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#071636] tabular-nums leading-none">
                    {tenureYears} {tenureYears === 1 ? 'Year' : 'Years'}{' '}
                    <span className="font-sans text-xs font-medium text-slate-400">
                      ({tenureYears * 12}m)
                    </span>
                  </span>
                </div>

                <input
                  id="calc-tenure"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => onTenureChange(Number(e.target.value) * 12)}
                  style={{
                    background: `linear-gradient(to right, #0A46A3 0%, #0A46A3 ${tenurePercent}%, #DCE5F5 ${tenurePercent}%, #DCE5F5 100%)`,
                  }}
                  className="he-slider mt-3.5"
                />

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {TENURE_PRESETS.map((yr) => {
                    const selected = tenureYears === yr;
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => onTenureChange(yr * 12)}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold tabular-nums transition-colors cursor-pointer border ${
                          selected
                            ? 'bg-[#071636] border-[#071636] text-white'
                            : 'bg-[#F8FAFF] border-[#E2EAF7] text-slate-500 hover:text-[#071636]'
                        }`}
                      >
                        {yr}Y
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="mt-7 pt-4 border-t border-slate-100 text-[11px] text-slate-400">
              *Indicative reducing-balance calculation. Exact sanction terms depend on
              lender underwriting.
            </p>
          </div>

          {/* RIGHT WORKBENCH: Midnight Sapphire Live Output & Amortization Console */}
          <div className="lg:col-span-6 bg-gradient-to-br from-[#071636] via-[#092152] to-[#0A46A3] text-white p-5 sm:p-9 lg:p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle Radial Sapphire Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#38BDF8]/15 blur-3xl"
            />

            <div className="relative z-10">
              {/* Top Output Header + View Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#7DD3FC]">
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
                  <span>Estimated Monthly EMI</span>
                </div>

                {/* Breakdown vs Schedule Switcher */}
                <div className="inline-flex p-1 rounded-full bg-black/25 border border-white/15">
                  <button
                    type="button"
                    onClick={() => setActiveView('breakdown')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      activeView === 'breakdown'
                        ? 'bg-white text-[#071636]'
                        : 'text-blue-100/80 hover:text-white'
                    }`}
                  >
                    <BarChart3 className="w-3 h-3" />
                    Breakdown
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('schedule')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      activeView === 'schedule'
                        ? 'bg-white text-[#071636]'
                        : 'text-blue-100/80 hover:text-white'
                    }`}
                  >
                    <CalendarRange className="w-3 h-3" />
                    Schedule
                  </button>
                </div>
              </div>

              {/* Monumental EMI Figure */}
              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="font-serif text-[46px] sm:text-[62px] font-semibold tracking-tight text-white tabular-nums leading-none">
                  {formatINR(emi.monthlyEmi)}
                </span>
                <span className="text-sm text-blue-200/80 font-medium">/ month</span>
              </div>

              {/* Switchable Analytical View */}
              <AnimatePresence mode="wait">
                {activeView === 'breakdown' ? (
                  <motion.div
                    key="breakdown"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="mt-7 space-y-6"
                  >
                    {/* Segmented Wealth Proportion Bar */}
                    <div>
                      <div className="flex items-center justify-between text-[11.5px] font-medium mb-2 tabular-nums">
                        <span className="text-white">
                          Principal · {emi.principalPercentage}%
                        </span>
                        <span className="text-[#7DD3FC]">
                          Interest · {emi.interestPercentage}%
                        </span>
                      </div>
                      <div className="h-3 w-full rounded-full bg-black/30 p-0.5 flex gap-1 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-white transition-all duration-300"
                          style={{ width: `${emi.principalPercentage}%` }}
                        />
                        <div
                          className="h-full rounded-full bg-[#38BDF8] transition-all duration-300"
                          style={{ width: `${emi.interestPercentage}%` }}
                        />
                      </div>
                    </div>

                    {/* 3-Metric Console Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-2xl bg-white/[0.07] border border-white/12 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200/75">
                          Principal
                        </p>
                        <p className="mt-1 font-serif text-[20px] font-semibold text-white tabular-nums">
                          {formatCompactINR(clampedAmount)}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.07] border border-white/12 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200/75">
                          Total Interest
                        </p>
                        <p className="mt-1 font-serif text-[20px] font-semibold text-[#7DD3FC] tabular-nums">
                          {formatCompactINR(emi.totalInterest)}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.07] border border-white/12 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200/75">
                          Total Payable
                        </p>
                        <p className="mt-1 font-serif text-[20px] font-semibold text-white tabular-nums">
                          {formatCompactINR(emi.totalPayment)}
                        </p>
                      </div>
                    </div>

                    {/* Live Amortization Balance Trajectory Graph */}
                    <div className="rounded-2xl bg-black/25 border border-white/12 p-4">
                      <div className="flex items-center justify-between text-[11px] mb-2">
                        <span className="font-semibold text-blue-100">
                          Remaining Principal Curve
                        </span>
                        <span className="text-[#7DD3FC] font-medium tabular-nums">
                          {formatCompactINR(clampedAmount)} → ₹0
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 300 88"
                        className="w-full h-24 overflow-visible"
                        aria-label="Loan balance payoff curve"
                      >
                        <defs>
                          <linearGradient id="console-area" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        <line x1="8" y1="20" x2="292" y2="20" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                        <line x1="8" y1="50" x2="292" y2="50" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                        <line x1="8" y1="80" x2="292" y2="80" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                        <path d={balanceCurve.balanceArea} fill="url(#console-area)" />
                        <path
                          d={balanceCurve.balancePath}
                          fill="none"
                          stroke="#7DD3FC"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle cx="8" cy="12" r="3.5" fill="#FFFFFF" />
                        <circle cx="292" cy="78" r="3.5" fill="#38BDF8" />
                      </svg>
                      <div className="flex justify-between text-[9.5px] uppercase tracking-wider text-blue-200/60 tabular-nums">
                        <span>Year 1</span>
                        <span>Midpoint</span>
                        <span>Year {tenureYears}</span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="schedule"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="mt-7 rounded-2xl bg-black/25 border border-white/12 overflow-hidden"
                  >
                    <div className="grid grid-cols-4 px-4 py-2.5 border-b border-white/10 text-[10px] font-bold uppercase tracking-wider text-blue-200/75">
                      <span>Year</span>
                      <span className="text-right">Principal</span>
                      <span className="text-right">Interest</span>
                      <span className="text-right">Balance</span>
                    </div>
                    <div className="divide-y divide-white/10">
                      {milestoneRows.map((row) => (
                        <div
                          key={row.year}
                          className="grid grid-cols-4 px-4 py-3 text-[12px] tabular-nums items-center"
                        >
                          <span className="font-semibold text-white">Yr {row.year}</span>
                          <span className="text-right text-blue-100">
                            {formatCompactINR(row.principalPaid)}
                          </span>
                          <span className="text-right text-[#7DD3FC]">
                            {formatCompactINR(row.interestPaid)}
                          </span>
                          <span className="text-right font-semibold text-white">
                            {formatCompactINR(row.closingBalance)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Console Conversion Bar */}
            <div className="relative z-10 mt-8 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[12px] text-blue-100/80">
                Compare actual bank term sheets for{' '}
                <span className="font-semibold text-white tabular-nums">
                  {formatCompactINR(clampedAmount)}
                </span>
              </p>

              <button
                type="button"
                onClick={onTalkToExpert}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#EFF6FF] text-[#071636] text-[13.5px] font-bold px-6 py-3 shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group shrink-0"
              >
                <span>Lock This Plan</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

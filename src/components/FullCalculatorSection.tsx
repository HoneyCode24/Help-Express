import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LOAN_CHAPTERS } from '../data/loansData';
import { calculateEmi, formatCompactINR, formatINR } from '../utils/emi';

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

const AMOUNT_TICKS = [
  { label: '₹50K', value: 50_000 },
  { label: '₹25L', value: 2_500_000 },
  { label: '₹50L', value: 5_000_000 },
  { label: '₹1Cr', value: 10_000_000 },
];

const RATE_TICKS = [
  { label: '8%', value: 8 },
  { label: '12%', value: 12 },
  { label: '16%', value: 16 },
  { label: '20%', value: 20 },
];

const TENURE_TICKS = [
  { label: '1 yr', value: 1 },
  { label: '10 yrs', value: 10 },
  { label: '20 yrs', value: 20 },
  { label: '30 yrs', value: 30 },
];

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
  const emi = useMemo(
    () => calculateEmi(amount, annualRate, tenureMonths),
    [amount, annualRate, tenureMonths]
  );

  const tenureYears = Math.max(1, Math.round(tenureMonths / 12));
  const clampedAmount = Math.min(Math.max(amount, 50_000), 10_000_000);
  const amountPercent = ((clampedAmount - 50_000) / (10_000_000 - 50_000)) * 100;
  const ratePercent = ((annualRate - 8) / (20 - 8)) * 100;
  const tenurePercent = ((tenureYears - 1) / (30 - 1)) * 100;

  const ringRadius = 42;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const principalDash = (emi.principalPercentage / 100) * ringCircumference;

  const curveBulgeY = Math.min(28, Math.max(6, Math.round((annualRate - 7) * 1.45)));
  const payoffPath = `M 8 10 Q 150 ${curveBulgeY}, 292 62`;
  const payoffArea = `${payoffPath} L 292 68 L 8 68 Z`;

  return (
    <section
      id="calculator"
      className="py-20 sm:py-28 lg:py-32 bg-ice-atmosphere border-t border-slate-200/60 relative overflow-x-clip"
    >
      {/* Blended Editorial Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:flex items-center justify-center absolute inset-x-0 top-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
      >
        <span className="font-serif uppercase tracking-[-0.03em] text-[13vw] leading-none bg-gradient-to-b from-[#0A46A3]/[0.055] via-[#2563EB]/[0.02] to-transparent bg-clip-text text-transparent whitespace-nowrap">
          Clarity
        </span>
      </div>

      {/* Subtle 2D Architectural Orbital Hairline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        fill="none"
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[720px] h-[720px] opacity-45"
      >
        <circle cx="400" cy="400" r="360" stroke="#C8D6EE" strokeWidth="1" />
        <circle cx="400" cy="400" r="280" stroke="#D9E3F4" strokeWidth="1" strokeDasharray="4 8" />
      </svg>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Architectural Index Rule */}
        <div className="flex items-center justify-between border-b border-slate-900/10 pb-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          <span>03 / Precision EMI Planner</span>
          <span className="hidden sm:inline">Live Amortization &amp; Repayment Breakdown</span>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-5">
            <div className="relative">
              <span
                aria-hidden="true"
                className="hidden sm:block pointer-events-none select-none absolute left-[2px] top-[2px] font-serif text-[40px] sm:text-[56px] xl:text-[66px] leading-[0.98] tracking-[-0.035em] font-medium text-transparent"
                style={{ WebkitTextStroke: '1px rgba(10, 70, 163, 0.14)' }}
              >
                Smarter loans,
              </span>

              <div className="overflow-hidden relative">
                <motion.h2
                  initial={{ y: '105%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                  className="font-serif text-[40px] sm:text-[56px] xl:text-[66px] leading-[0.98] tracking-[-0.035em] font-medium bg-gradient-to-br from-[#071636] via-[#0B2D6E] to-[#0A46A3] bg-clip-text text-transparent pb-1"
                >
                  Smarter loans,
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
                  better decisions<span className="text-[#2563EB]">.</span>
                </motion.p>
                <svg
                  viewBox="0 0 240 12"
                  fill="none"
                  className="w-52 sm:w-64 h-3 mt-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M4 8.5C70 2.5 162 2.5 234 7.5"
                    stroke="#2563EB"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <p className="mt-5 text-[15.5px] text-slate-600 leading-relaxed max-w-md">
              See what your monthly instalment, interest cost, and payoff curve look like
              before you commit to a bank.
            </p>

            {/* Quick Loan Presets */}
            <div className="mt-6 flex flex-wrap gap-2">
              {LOAN_CHAPTERS.map((ch) => {
                const active = selectedProductId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onSelectProduct(ch.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#071636] border-[#071636] text-white shadow-sm'
                        : 'bg-white border-[#D4DFEF] text-slate-600 hover:border-[#0A46A3]/45 hover:text-[#071636]'
                    }`}
                  >
                    {ch.titleLine1} {ch.titleLine2}
                  </button>
                );
              })}
            </div>

            {/* Crisp Architectural Summary Strip */}
            <div className="mt-7 grid grid-cols-3 gap-3 rounded-2xl bg-white/95 border border-[#D4DFEF] p-4 shadow-[0_12px_32px_rgba(7,22,54,0.05)]">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Principal
                </p>
                <p className="mt-0.5 font-serif text-[20px] font-semibold text-[#071636] tabular-nums">
                  {formatCompactINR(clampedAmount)}
                </p>
              </div>
              <div className="border-l border-slate-200 pl-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Total Interest
                </p>
                <p className="mt-0.5 font-serif text-[20px] font-semibold text-[#2563EB] tabular-nums">
                  {formatCompactINR(emi.totalInterest)}
                </p>
              </div>
              <div className="border-l border-slate-200 pl-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Total Outflow
                </p>
                <p className="mt-0.5 font-serif text-[20px] font-semibold text-[#0A46A3] tabular-nums">
                  {formatCompactINR(emi.totalPayment)}
                </p>
              </div>
            </div>

            {/* Dual-Arrow Swap Primary CTA */}
            <button
              type="button"
              onClick={onTalkToExpert}
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#0A46A3] hover:bg-[#07357D] text-white text-[14px] font-medium px-6 py-3.5 shadow-[0_14px_30px_rgba(10,70,163,0.25)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group overflow-hidden"
            >
              <span>Lock This Plan with an Expert</span>
              <span className="relative w-4 h-4 overflow-hidden inline-flex items-center justify-center">
                <ArrowRight className="w-4 h-4 absolute transition-transform duration-300 group-hover:translate-x-5" />
                <ArrowRight className="w-4 h-4 absolute -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
              </span>
            </button>
          </div>

          {/* RIGHT COLUMN: Two-Tone Midnight Sapphire & Pure-White Instrument */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="relative rounded-[26px] overflow-hidden border border-[#0A46A3]/18 shadow-[0_32px_80px_-14px_rgba(7,22,54,0.18)] bg-white"
            >
              {/* TOP MIDNIGHT SAPPHIRE OUTPUT STAGE */}
              <div className="bg-gradient-to-br from-[#071636] via-[#0A2558] to-[#0A46A3] text-white px-6 sm:px-9 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#7DD3FC]">
                    <span className="w-5 h-px bg-[#7DD3FC]" />
                    <span>Estimated Monthly Instalment</span>
                  </div>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-serif text-[38px] sm:text-[54px] font-semibold text-white tracking-tight tabular-nums leading-none">
                      {formatINR(emi.monthlyEmi)}
                    </span>
                    <span className="text-xs sm:text-sm text-blue-200/80 font-medium">/ month</span>
                  </div>

                  <p className="mt-2 text-[12.5px] text-blue-100/80 tabular-nums">
                    Total repayment:{' '}
                    <span className="font-semibold text-white">
                      {formatINR(emi.totalPayment)}
                    </span>{' '}
                    over {tenureYears} {tenureYears === 1 ? 'year' : 'years'}
                  </p>
                </div>

                {/* High-Contrast Principal vs Interest SVG Ring */}
                <div className="flex items-center gap-4 bg-black/25 border border-white/15 rounded-2xl px-4 py-3 self-start sm:self-auto">
                  <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r={ringRadius}
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r={ringRadius}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="8"
                        strokeDasharray={`${principalDash} ${ringCircumference}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute font-serif text-[15px] font-semibold text-white tabular-nums">
                      {emi.principalPercentage}%
                    </span>
                  </div>

                  <div className="space-y-1.5 text-[11.5px] tabular-nums">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-white" />
                      <span className="text-blue-100/80">Principal</span>
                      <span className="font-semibold text-white ml-auto">
                        {emi.principalPercentage}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                      <span className="text-blue-100/80">Interest</span>
                      <span className="font-semibold text-[#7DD3FC] ml-auto">
                        {emi.interestPercentage}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* BOTTOM SOLID WHITE CALIBRATION DECK */}
              <div className="px-6 sm:px-9 py-7 space-y-6 bg-white">
                {/* Loan Amount Slider + Scale Ticks */}
                <div>
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="calc-amount"
                      className="text-[12px] font-bold uppercase tracking-[0.14em] text-slate-500"
                    >
                      Loan Amount
                    </label>
                    <span className="font-serif text-[22px] font-semibold text-[#071636] tabular-nums">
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
                      background: `linear-gradient(to right, #0A46A3 0%, #0A46A3 ${amountPercent}%, #CBD5E1 ${amountPercent}%, #CBD5E1 100%)`,
                    }}
                    className="he-slider mt-2.5"
                  />
                  <div className="mt-1.5 flex items-start justify-between">
                    {AMOUNT_TICKS.map((t) => (
                      <button
                        key={t.label}
                        type="button"
                        onClick={() => onAmountChange(t.value)}
                        className="flex flex-col items-center group cursor-pointer"
                      >
                        <span className="w-px h-1.5 bg-slate-300 group-hover:bg-[#0A46A3]" />
                        <span className="text-[10px] font-semibold text-slate-400 group-hover:text-[#071636] tabular-nums mt-0.5">
                          {t.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interest Rate + Tenure */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <label
                        htmlFor="calc-rate"
                        className="text-[12px] font-bold uppercase tracking-[0.14em] text-slate-500"
                      >
                        Interest Rate
                      </label>
                      <span className="font-serif text-[20px] font-semibold text-[#0A46A3] tabular-nums">
                        {annualRate.toFixed(1).replace(/\.0$/, '')}% p.a.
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
                        background: `linear-gradient(to right, #2563EB 0%, #2563EB ${ratePercent}%, #CBD5E1 ${ratePercent}%, #CBD5E1 100%)`,
                      }}
                      className="he-slider mt-2.5"
                    />
                    <div className="mt-1.5 flex items-start justify-between">
                      {RATE_TICKS.map((t) => (
                        <button
                          key={t.label}
                          type="button"
                          onClick={() => onRateChange(t.value)}
                          className="flex flex-col items-center group cursor-pointer"
                        >
                          <span className="w-px h-1.5 bg-slate-300 group-hover:bg-[#2563EB]" />
                          <span className="text-[10px] font-semibold text-slate-400 group-hover:text-[#071636] tabular-nums mt-0.5">
                            {t.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between">
                      <label
                        htmlFor="calc-tenure"
                        className="text-[12px] font-bold uppercase tracking-[0.14em] text-slate-500"
                      >
                        Loan Tenure
                      </label>
                      <span className="font-serif text-[20px] font-semibold text-[#071636] tabular-nums">
                        {tenureYears} {tenureYears === 1 ? 'yr' : 'yrs'}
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
                        background: `linear-gradient(to right, #0A46A3 0%, #0A46A3 ${tenurePercent}%, #CBD5E1 ${tenurePercent}%, #CBD5E1 100%)`,
                      }}
                      className="he-slider mt-2.5"
                    />
                    <div className="mt-1.5 flex items-start justify-between">
                      {TENURE_TICKS.map((t) => (
                        <button
                          key={t.label}
                          type="button"
                          onClick={() => onTenureChange(t.value * 12)}
                          className="flex flex-col items-center group cursor-pointer"
                        >
                          <span className="w-px h-1.5 bg-slate-300 group-hover:bg-[#0A46A3]" />
                          <span className="text-[10px] font-semibold text-slate-400 group-hover:text-[#071636] tabular-nums mt-0.5">
                            {t.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Live Balance Payoff Curve Trajectory */}
                <div className="rounded-2xl bg-[#F5F8FF] border border-[#DCE5F5] px-4 pt-3 pb-2.5">
                  <div className="flex items-center justify-between text-[10.5px] font-semibold text-slate-500">
                    <span>Principal Balance Trajectory</span>
                    <span className="text-[#0A46A3] tabular-nums">
                      {formatCompactINR(clampedAmount)} → ₹0 in {tenureYears} yrs
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 300 72"
                    className="w-full h-14 mt-1 overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="calc-payoff-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>
                    <path d={payoffArea} fill="url(#calc-payoff-fill)" />
                    <path
                      d={payoffPath}
                      fill="none"
                      stroke="#0A46A3"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="8" cy="10" r="3.5" fill="#3B82F6" />
                    <circle cx="292" cy="62" r="3.5" fill="#0A46A3" />
                  </svg>
                </div>

                <p className="text-[11px] italic text-slate-400 text-center">
                  Illustrative estimate only. Final rate, eligibility and charges are
                  decided by the lender.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

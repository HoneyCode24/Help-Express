import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Bell, ShieldCheck } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { LOAN_CHAPTERS, type LoanChapter } from '../data/loansData';

interface HeroPhoneShowcaseProps {
  selectedProductId: string;
  onSelectChapter: (chapter: LoanChapter) => void;
  onCheckEligibility: () => void;
  onViewCalculator: () => void;
}

interface LoanPhoneSpec {
  tabLabel: string;
  rate: string;
  badge: string;
  subline: string;
  emiValue: string;
  rangeValue: string;
  processingValue: string;
  curvePath: string;
  curveArea: string;
  marketPath: string;
}

const PHONE_SPECS: Record<string, LoanPhoneSpec> = {
  'personal-loan': {
    tabLabel: 'Personal',
    rate: '10.49%',
    badge: 'Lowest Rate Matched',
    subline: 'Flexible Tenure · Rapid Screening',
    emiValue: '₹10,745',
    rangeValue: '₹50K – ₹40L',
    processingValue: '24 Hours',
    marketPath: 'M 8 24 Q 140 28, 292 22',
    curvePath: 'M 8 28 Q 145 48, 292 78',
    curveArea: 'M 8 28 Q 145 48, 292 78 L 292 94 L 8 94 Z',
  },
  'business-loan': {
    tabLabel: 'Business',
    rate: '11.25%',
    badge: 'MSME Priority Desk',
    subline: 'GST & Cashflow Based · Selaqui Desk',
    emiValue: '₹39,050',
    rangeValue: '₹3L – ₹2Cr',
    processingValue: '48 Hours',
    marketPath: 'M 8 22 Q 150 25, 292 20',
    curvePath: 'M 8 26 Q 150 50, 292 80',
    curveArea: 'M 8 26 Q 150 50, 292 80 L 292 94 L 8 94 Z',
  },
  'home-loan': {
    tabLabel: 'Home',
    rate: '8.40%',
    badge: 'Prime Housing ROI',
    subline: 'Up to 90% LTV · Balance Transfer',
    emiValue: '₹30,592',
    rangeValue: '₹5L – ₹5Cr',
    processingValue: '4–6 Days',
    marketPath: 'M 8 26 Q 145 27, 292 23',
    curvePath: 'M 8 30 Q 145 55, 292 82',
    curveArea: 'M 8 30 Q 145 55, 292 82 L 292 94 L 8 94 Z',
  },
  lap: {
    tabLabel: 'LAP',
    rate: '9.25%',
    badge: 'High Property LTV',
    subline: 'Residential & Commercial Assets',
    emiValue: '₹51,890',
    rangeValue: '₹10L – ₹10Cr',
    processingValue: '5 Days',
    marketPath: 'M 8 24 Q 150 26, 292 21',
    curvePath: 'M 8 28 Q 150 52, 292 80',
    curveArea: 'M 8 28 Q 150 52, 292 80 L 292 94 L 8 94 Z',
  },
};

/**
 * Tilted 3D-perspective titanium iPhone centerpiece inspired by luxury editorial fintech,
 * using the Help ₹ Express Royal Cobalt & Midnight Sapphire palette.
 */
export const HeroPhoneShowcase: React.FC<HeroPhoneShowcaseProps> = ({
  selectedProductId,
  onSelectChapter,
  onCheckEligibility,
  onViewCalculator,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Base resting 3D tilt (matching reference angle) + subtle cursor parallax
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-19, -9]), {
    stiffness: 150,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, 1]), {
    stiffness: 150,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const spec = PHONE_SPECS[selectedProductId] ?? PHONE_SPECS['personal-loan'];

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center py-4 perspective-[1400px]"
    >
      {/* Soft Ground Contact Shadow beneath tilted phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 w-64 h-12 rounded-full bg-[#071636]/25 blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 28, rotateZ: 5 }}
        animate={{ opacity: 1, y: 0, rotateZ: 3.5 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
        style={{
          rotateY,
          rotateX,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-[290px] max-w-[85vw] sm:w-[340px] lg:w-[356px] sm:rotate-[1.5deg]"
      >
        {/* Simulated Right-Side Extruded Titanium Chassis Thickness */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-3 bottom-3 -right-[8px] w-[14px] rounded-r-[38px] bg-gradient-to-b from-[#4B5568] via-[#1E2636] to-[#3B4457] border-r border-white/25 -z-10"
        />

        {/* Titanium Bezel */}
        <div className="relative rounded-[46px] p-[9px] bg-gradient-to-br from-[#2F394D] via-[#0B1222] to-[#1D2638] shadow-[0_38px_85px_-16px_rgba(7,22,54,0.48),0_0_0_1px_rgba(255,255,255,0.32)_inset]">
          {/* Left Volume Buttons */}
          <span
            aria-hidden="true"
            className="absolute -left-[2.5px] top-24 w-[2.5px] h-7 rounded-l-full bg-slate-500"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[2.5px] top-36 w-[2.5px] h-11 rounded-l-full bg-slate-500"
          />

          {/* Inner Crisp Display */}
          <div className="relative rounded-[38px] bg-[#F8FAFF] overflow-hidden">
            {/* Top Midnight Sapphire Header */}
            <div className="bg-gradient-to-br from-[#071636] via-[#0B224D] to-[#0A46A3] text-white px-5 pt-3 pb-4">
              {/* Status Bar + Dynamic Island */}
              <div className="flex items-center justify-between pb-3">
                <span className="text-[10px] font-semibold text-white/90 tabular-nums">
                  9:41
                </span>
                <div className="w-[96px] h-[22px] rounded-full bg-[#030711] flex items-center justify-end px-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#131D33] ring-1 ring-white/10" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-white/85" />
                  <span className="w-3 h-1.5 rounded-[2px] border border-white/85 p-[1px] flex">
                    <span className="w-full h-full bg-white rounded-[1px]" />
                  </span>
                </div>
              </div>

              {/* App Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-white flex items-center justify-center shadow-xs">
                    <BrandMark size={14} />
                  </span>
                  <span className="font-serif text-[14.5px] font-semibold text-white tracking-tight">
                    Help Express
                  </span>
                </div>
                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/85">
                  <Bell className="w-3 h-3" />
                </span>
              </div>

              {/* 4 Pill Tabs */}
              <div
                role="tablist"
                aria-label="Loan verticals"
                className="mt-3.5 grid grid-cols-4 gap-1"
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
                      className={`py-1.5 rounded-full text-[10px] font-semibold transition-all duration-150 cursor-pointer ${
                        active
                          ? 'bg-white text-[#071636] shadow-sm'
                          : 'bg-white/10 text-blue-100/80 hover:bg-white/20 hover:text-white'
                      }`}
                    >
                      {PHONE_SPECS[chapter.id]?.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* White Screen Content */}
            <div className="px-4 pt-4 pb-3.5 space-y-3 bg-[#F4F7FC]">
              {/* Pre-Approved Rate Headline */}
              <div className="px-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
                    Best Matched For
                  </span>
                  <span className="rounded-full bg-[#EBF2FE] border border-[#0A46A3]/15 px-2.5 py-0.5 text-[9.5px] font-semibold text-[#0A46A3]">
                    {spec.badge}
                  </span>
                </div>

                <div className="mt-1 flex items-baseline gap-1">
                  <span className="font-serif text-[32px] font-bold text-[#071636] tabular-nums leading-none tracking-tight">
                    {spec.rate}
                  </span>
                  <span className="text-[11.5px] font-semibold text-slate-500">
                    p.a.*
                  </span>
                </div>

                <p className="mt-1 text-[10.5px] text-slate-500 font-medium">
                  {spec.subline}
                </p>
              </div>

              {/* Rate Comparison Chart Card */}
              <div className="rounded-2xl bg-white border border-[#DCE5F5] p-3 shadow-[0_6px_18px_rgba(7,22,54,0.04)]">
                <div className="flex items-center justify-between text-[9.5px] mb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0A46A3]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0A46A3]" />
                      Your Rate
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                      Market Avg
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onViewCalculator}
                    className="font-semibold text-[#0A46A3] hover:underline cursor-pointer"
                  >
                    View Details →
                  </button>
                </div>

                <svg
                  viewBox="0 0 300 96"
                  className="w-full h-[78px] overflow-visible"
                  aria-label="Rate comparison curve"
                >
                  <defs>
                    <linearGradient id="tilted-phone-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <line x1="8" y1="24" x2="292" y2="24" stroke="#EEF2F9" strokeWidth="1" />
                  <line x1="8" y1="54" x2="292" y2="54" stroke="#EEF2F9" strokeWidth="1" />
                  <line x1="8" y1="84" x2="292" y2="84" stroke="#EEF2F9" strokeWidth="1" />

                  <path
                    d={spec.marketPath}
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  <path d={spec.curveArea} fill="url(#tilted-phone-grad)" />
                  <motion.path
                    key={`curve-${selectedProductId}`}
                    d={spec.curvePath}
                    fill="none"
                    stroke="#0A46A3"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0.3 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <circle cx="8" cy="28" r="3" fill="#2563EB" />
                  <circle cx="292" cy={spec.curvePath.slice(-2)} r="3.5" fill="#0A46A3" />
                </svg>

                <div className="flex items-center justify-between text-[8.5px] font-medium text-slate-400">
                  <span>6 Months</span>
                  <span>1 Year</span>
                  <span>3 Years</span>
                  <span>5 Years</span>
                </div>
              </div>

              {/* 3-Column Metric Row (EMI | Loan Amount | Processing) */}
              <div className="grid grid-cols-3 gap-1.5">
                <div className="rounded-xl bg-white border border-[#DCE5F5] px-2.5 py-2">
                  <p className="text-[9px] font-medium text-slate-400">Est. EMI</p>
                  <p className="mt-0.5 text-[12px] font-bold text-[#071636] tabular-nums">
                    {spec.emiValue}
                  </p>
                  <p className="text-[8.5px] text-slate-400">/month</p>
                </div>
                <div className="rounded-xl bg-white border border-[#DCE5F5] px-2.5 py-2">
                  <p className="text-[9px] font-medium text-slate-400">Loan Range</p>
                  <p className="mt-0.5 text-[11.5px] font-bold text-[#071636] tabular-nums leading-tight">
                    {spec.rangeValue}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-[#DCE5F5] px-2.5 py-2">
                  <p className="text-[9px] font-medium text-slate-400">Processing</p>
                  <p className="mt-0.5 text-[11.5px] font-bold text-[#0A46A3] tabular-nums">
                    {spec.processingValue}
                  </p>
                </div>
              </div>

              {/* Dark Midnight-Sapphire Footer Dock inside Phone */}
              <div className="rounded-2xl bg-[#071636] text-white p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-white/10 text-[#60A5FA] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold text-white leading-tight">
                      100% Secure &amp; Transparent
                    </p>
                    <p className="text-[9.5px] text-blue-100/70">
                      11 bank desks screened in 1 soft check.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onCheckEligibility}
                  className="mt-3 w-full py-2.5 px-4 rounded-full bg-[#0A46A3] hover:bg-[#1D4ED8] text-white text-[12px] font-semibold flex items-center justify-center gap-2 border border-white/15 transition-colors cursor-pointer group"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            {/* Home Indicator */}
            <div className="pb-2 pt-0.5 bg-[#F4F7FC] flex justify-center">
              <div className="w-24 h-1 rounded-full bg-slate-900/20" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

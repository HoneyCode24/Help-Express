import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Building2, CalendarCheck2, Play, ShieldCheck } from 'lucide-react';
import { HeroPhoneShowcase } from './HeroPhoneShowcase';
import { PartnerMarquee } from './PartnerMarquee';
import type { LoanChapter } from '../data/loansData';

interface HeroSectionProps {
  selectedProductId: string;
  onSelectChapter: (chapter: LoanChapter) => void;
  onExploreLoans: () => void;
  onWatchHowItWorks: () => void;
  onCheckEligibility: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedProductId,
  onSelectChapter,
  onExploreLoans,
  onWatchHowItWorks,
  onCheckEligibility,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['0%', '-4%']);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-between overflow-x-clip bg-gradient-to-b from-[#DCEAF8] via-[#EDF4FB] to-white pt-20 sm:pt-24"
    >
      {/* Dehradun & Mussoorie Backdrop */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      >
        <img
          src="/images/dehradun-hero.jpg"
          alt="Dehradun and Mussoorie Himalayan foothills landscape"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#DCEAF8]/50 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_56%_at_18%_42%,rgba(244,249,255,0.78)_0%,rgba(244,249,255,0)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_42%_50%_at_84%_42%,rgba(244,249,255,0.72)_0%,rgba(244,249,255,0)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/85 to-transparent" />
      </motion.div>

      {/* Atmospheric Blended DEHRADUN Wordmark */}
      <motion.div
        style={{ x: watermarkX }}
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:flex items-center justify-center absolute inset-x-0 top-[16%] z-[5] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_16%,black_84%,transparent)]"
      >
        <span className="font-serif uppercase tracking-[-0.03em] text-[15.5vw] leading-none bg-gradient-to-b from-[#163454]/[0.075] via-[#264D73]/[0.035] to-transparent bg-clip-text text-transparent mix-blend-multiply whitespace-nowrap">
          Dehradun
        </span>
      </motion.div>

      {/* Subtle Tactile Film Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.026] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Swiss Editorial Top Margin Hairline & Coordinates */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-1.5 sm:pt-2">
        <div className="flex items-center justify-between border-b border-slate-900/10 pb-2 text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600/85">
          <span>30.36° N · Selaqui, Dehradun</span>
          <span className="hidden sm:inline">Private &amp; MSME Loan Advisory · Est. 2018</span>
        </div>
      </div>

      {/* Main Responsive Stage */}
      <div className="relative flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-6 lg:py-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
        {/* LEFT COLUMN (Desktop Left + Unified Mobile Headline) */}
        <div className="lg:col-span-4 relative z-10 flex flex-col items-start text-left">
          {/* Desktop Split Left ("Your Financial") */}
          <div className="hidden lg:block">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
                className="font-editorial italic font-normal text-[64px] xl:text-[72px] leading-[0.88] tracking-[-0.02em] text-[#0B4D35] pl-12"
              >
                Your
              </motion.p>
            </div>

            <div className="overflow-visible lg:-mr-14 relative mt-0.5">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute left-[3px] top-[3px] font-serif text-[82px] xl:text-[106px] leading-[0.86] tracking-[-0.045em] font-medium whitespace-nowrap text-transparent"
                style={{ WebkitTextStroke: '1px rgba(11, 77, 53, 0.16)' }}
              >
                Financial
              </span>
              <div className="overflow-hidden relative">
                <motion.h1
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.07 }}
                  className="font-serif text-[82px] xl:text-[106px] leading-[0.86] tracking-[-0.045em] font-medium whitespace-nowrap bg-gradient-to-br from-[#071121] via-[#102A43] to-[#0B4D35] bg-clip-text text-transparent pb-1.5"
                >
                  Financial
                </motion.h1>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Cohesive Unbroken Headline ("Your Financial Goals. Our Priority.") */}
          <div className="lg:hidden w-full">
            <p className="font-editorial italic text-[36px] sm:text-[48px] leading-[0.95] text-[#0B4D35]">
              Your
            </p>
            <h1 className="font-serif text-[46px] sm:text-[66px] leading-[0.94] tracking-[-0.035em] font-medium bg-gradient-to-br from-[#071121] via-[#102A43] to-[#0B4D35] bg-clip-text text-transparent pb-1">
              Financial Goals.
            </h1>
            <p className="font-editorial italic text-[36px] sm:text-[48px] leading-[1.02] text-[#0B4D35] font-semibold">
              Our Priority<span className="text-[#D4A12A]">.</span>
            </p>
            <svg viewBox="0 0 220 12" fill="none" className="w-40 sm:w-48 h-2.5 mt-0.5" aria-hidden="true">
              <path
                d="M4 8.5C64 2.5 148 2.5 214 7.5"
                stroke="#D4A12A"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Self-drawing Gold Rule + Hinglish Tagline */}
          <div className="mt-4 flex items-stretch gap-3.5 relative z-30">
            <motion.span
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.28 }}
              style={{ transformOrigin: 'top' }}
              className="w-[2px] bg-[#D4A12A] rounded-full shrink-0"
            />
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.3 }}
              className="font-editorial italic text-[22px] sm:text-[26px] text-[#0B1528] font-medium leading-snug"
            >
              Jaroorat aapki, saath humara.
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.36 }}
            className="mt-3.5 text-[14.5px] sm:text-[15px] text-slate-700 leading-relaxed max-w-[385px] relative z-30"
          >
            From home to business, we help you get the right loan with a simple
            process, expert guidance, and complete transparency.
          </motion.p>

          {/* Dual-Arrow Primary CTA + Secondary Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.44 }}
            className="mt-6 flex flex-wrap items-center gap-4 relative z-30"
          >
            <button
              type="button"
              onClick={onExploreLoans}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0B4D35] hover:bg-[#073826] text-white text-[14px] font-medium px-6 py-3.5 shadow-[0_14px_30px_rgba(11,77,53,0.22)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group overflow-hidden"
            >
              <span>Explore Loan Options</span>
              <span className="relative w-4 h-4 overflow-hidden inline-flex items-center justify-center">
                <ArrowRight className="w-4 h-4 absolute transition-transform duration-300 group-hover:translate-x-5" />
                <ArrowRight className="w-4 h-4 absolute -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
              </span>
            </button>

            <button
              type="button"
              onClick={onWatchHowItWorks}
              className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#0B1528] hover:text-[#0B4D35] transition-colors cursor-pointer group"
            >
              <span className="w-10 h-10 rounded-full bg-white/95 border border-slate-200 shadow-sm flex items-center justify-center group-hover:border-[#0B4D35]/40 group-hover:scale-105 transition-all">
                <Play className="w-3.5 h-3.5 fill-[#0B1528] text-[#0B1528] ml-0.5" />
              </span>
              <span>Watch How It Works</span>
            </button>
          </motion.div>
        </div>

        {/* CENTER COLUMN: High-Contrast Loan Rate & Graph iPhone Showcase */}
        <div className="lg:col-span-4 relative z-20 flex justify-center items-center">
          <HeroPhoneShowcase
            selectedProductId={selectedProductId}
            onSelectChapter={onSelectChapter}
            onCheckEligibility={onCheckEligibility}
          />
        </div>

        {/* RIGHT COLUMN: Desktop Headline Closure + Responsive Firm Credentials Card */}
        <div className="lg:col-span-4 relative z-10 flex flex-col items-center lg:items-end text-center lg:text-right">
          <div className="hidden lg:block lg:-ml-12 relative">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute left-[3px] top-[3px] font-serif text-[82px] xl:text-[106px] leading-[0.86] tracking-[-0.045em] font-medium text-transparent"
              style={{ WebkitTextStroke: '1px rgba(11, 77, 53, 0.16)' }}
            >
              Goals.
            </span>

            <div className="overflow-hidden relative">
              <motion.p
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.14 }}
                className="font-serif text-[82px] xl:text-[106px] leading-[0.86] tracking-[-0.045em] font-medium bg-gradient-to-br from-[#071121] via-[#102A43] to-[#0B4D35] bg-clip-text text-transparent pb-1.5"
              >
                Goals.
              </motion.p>
            </div>

            <div className="overflow-hidden relative inline-block">
              <motion.p
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.22 }}
                className="font-editorial italic text-[54px] xl:text-[72px] leading-[0.98] text-[#0B4D35] font-semibold mt-0.5 whitespace-nowrap"
              >
                Our Priority<span className="text-[#D4A12A]">.</span>
              </motion.p>
              <motion.svg
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.5 }}
                viewBox="0 0 220 12"
                fill="none"
                className="w-44 sm:w-52 h-3 lg:ml-auto mt-0.5"
                aria-hidden="true"
              >
                <motion.path
                  d="M4 8.5C64 2.5 148 2.5 214 7.5"
                  stroke="#D4A12A"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </motion.svg>
            </div>
          </div>

          {/* Authentic Firm Trust Bar */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.38 }}
            className="lg:mt-7 w-full max-w-[360px] rounded-2xl bg-white/95 border border-[#D4DFEF] shadow-[0_16px_40px_rgba(11,21,40,0.08)] px-4 py-3 text-left relative z-30"
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 text-[11.5px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B1528]">
                <Building2 className="w-3.5 h-3.5 text-[#0B4D35]" />
                11 Lending Partners
              </span>
              <span className="h-3.5 w-px bg-slate-200" />
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B1528]">
                <CalendarCheck2 className="w-3.5 h-3.5 text-[#C99A2E]" />
                Since 2018
              </span>
            </div>

            <div className="pt-2.5 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#0B4D35]/10 text-[#0B4D35] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
              </span>
              <p className="text-[11.5px] font-semibold text-[#0B1528]">
                Direct Bank &amp; NBFC Desks{' '}
                <span className="font-normal text-slate-500">· Zero Hidden Fees</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Banking Partner Strip */}
      <PartnerMarquee />
    </section>
  );
};

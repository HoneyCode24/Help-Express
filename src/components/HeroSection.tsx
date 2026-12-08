import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Headphones, Play, ShieldCheck, Zap } from 'lucide-react';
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

  const scrollToCalculator = () => {
    const el = document.querySelector('#calculator');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToNext = () => {
    const el = document.querySelector('#loans');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex flex-col justify-between overflow-x-clip bg-[#DCE5F0]"
    >
      {/* 100vh Serene Misty Himalayan Stage */}
      <div className="relative min-h-screen flex flex-col justify-between pt-20 sm:pt-24">
        {/* Desaturated Editorial Misty Himalayan Peaks Backdrop */}
        <motion.div
          style={{ y: bgY }}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        >
          <img
            src="/images/dehradun-hero.jpg"
            alt="Dehradun and Mussoorie Himalayan foothills in morning mist"
            className="w-full h-full object-cover object-center grayscale-[35%] contrast-[1.04] brightness-[1.03]"
          />
          {/* Serene silver-ice atmospheric haze */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#DDE6F1]/75 via-[#E8EEF6]/35 to-[#F4F7FC]/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_58%_at_18%_44%,rgba(241,245,251,0.75)_0%,rgba(241,245,251,0)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_44%_54%_at_84%_44%,rgba(241,245,251,0.68)_0%,rgba(241,245,251,0)_100%)]" />
          {/* Soft mist fade at very bottom */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/70 to-transparent" />
        </motion.div>

        {/* Subtle Tactile Editorial Film Grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.025] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Large Sweeping Orbital Ring Behind Phone (matches reference) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 900"
          fill="none"
          className="pointer-events-none hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] z-[8]"
        >
          <circle
            cx="450"
            cy="450"
            r="330"
            stroke="rgba(255, 255, 255, 0.72)"
            strokeWidth="1.2"
          />
        </svg>

        {/* Main 3-Column Editorial Hero Stage */}
        <div className="relative z-10 flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-6 lg:py-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 relative z-10 flex flex-col items-start text-left">
            {/* Tracked Value Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-slate-600 mb-5"
            >
              Secure &nbsp;•&nbsp; Transparent &nbsp;•&nbsp; Fast
            </motion.p>

            {/* Desktop Headline ("Your Financial / Partner for a Better Tomorrow.") */}
            <div className="hidden lg:block">
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                  className="font-editorial italic font-normal text-[54px] xl:text-[64px] leading-[0.88] text-[#0A46A3] pl-8"
                >
                  Your
                </motion.p>
              </div>
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.06 }}
                  className="font-serif text-[74px] xl:text-[96px] leading-[0.88] tracking-[-0.04em] text-[#071636] font-medium"
                >
                  Financial
                </motion.h1>
              </div>
              <div className="overflow-hidden mt-2">
                <motion.p
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.14 }}
                  className="font-editorial italic text-[28px] xl:text-[34px] leading-[1.1] text-[#071636] font-medium whitespace-nowrap"
                >
                  Partner for a Better Tomorrow.
                </motion.p>
              </div>
            </div>

            {/* Mobile & Tablet Cohesive Unbroken Headline */}
            <div className="lg:hidden w-full">
              <p className="font-editorial italic text-[36px] sm:text-[46px] leading-[0.95] text-[#0A46A3]">
                Your
              </p>
              <h1 className="font-serif text-[46px] sm:text-[64px] leading-[0.94] tracking-[-0.035em] font-medium text-[#071636]">
                Financial Goals.
              </h1>
              <p className="font-editorial italic text-[26px] sm:text-[34px] leading-[1.1] text-[#0A46A3] font-semibold mt-1">
                Our Priority.
              </p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.24 }}
              className="mt-5 text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed max-w-[370px]"
            >
              Simple, secure, and transparent loan solutions across 11+ banking partners
              in Dehradun — all in one place.
            </motion.p>

            {/* Primary Dark Sapphire Pill + Play Trigger */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.32 }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onExploreLoans}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#071636] hover:bg-[#0A46A3] text-white text-[13.5px] font-medium px-6 py-3.5 shadow-[0_14px_30px_rgba(7,22,54,0.22)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group overflow-hidden"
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
                className="inline-flex items-center gap-2.5 text-[13.5px] font-medium text-[#071636] hover:text-[#0A46A3] transition-colors cursor-pointer group"
              >
                <span className="w-10 h-10 rounded-full bg-white/95 border border-slate-200 shadow-sm flex items-center justify-center group-hover:border-[#0A46A3]/40 group-hover:scale-105 transition-all">
                  <Play className="w-3.5 h-3.5 fill-[#071636] text-[#071636] ml-0.5" />
                </span>
                <span>Watch How It Works</span>
              </button>
            </motion.div>
          </div>

          {/* CENTER COLUMN: Tilted 3D Perspective iPhone Showcase */}
          <div className="lg:col-span-4 relative z-20 flex justify-center items-center">
            <HeroPhoneShowcase
              selectedProductId={selectedProductId}
              onSelectChapter={onSelectChapter}
              onCheckEligibility={onCheckEligibility}
              onViewCalculator={scrollToCalculator}
            />
          </div>

          {/* RIGHT COLUMN: Desktop "Goals. Our Priority." + Clean Frosted 3-Feature Stack */}
          <div className="lg:col-span-4 relative z-10 flex flex-col items-center lg:items-end text-center lg:text-right">
            <div className="hidden lg:block">
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.12 }}
                  className="font-serif text-[74px] xl:text-[96px] leading-[0.88] tracking-[-0.04em] text-[#071636] font-medium"
                >
                  Goals.
                </motion.p>
              </div>

              <div className="overflow-hidden mt-1">
                <motion.p
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.2 }}
                  className="font-editorial italic text-[46px] xl:text-[58px] leading-[0.98] text-[#0A46A3] font-medium whitespace-nowrap"
                >
                  Our Priority.
                </motion.p>
              </div>
            </div>

            {/* Minimal Frosted 3-Pillar Feature Card (Matches Reference) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.34 }}
              className="lg:mt-8 w-full max-w-[290px] rounded-2xl bg-white/75 backdrop-blur-md border border-white/85 shadow-[0_16px_40px_rgba(7,22,54,0.08)] p-4.5 text-left space-y-3.5"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-[#0A46A3] shrink-0 shadow-2xs">
                  <Zap className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold text-[#071636] leading-tight">
                    Lightning Fast
                  </p>
                  <p className="text-[11px] text-slate-500">Screen 11 Banks in Minutes</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-[#0A46A3] shrink-0 shadow-2xs">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold text-[#071636] leading-tight">
                    Bank-Grade Privacy
                  </p>
                  <p className="text-[11px] text-slate-500">Zero Blind CIBIL Inquiries</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-[#0A46A3] shrink-0 shadow-2xs">
                  <Headphones className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold text-[#071636] leading-tight">
                    Dedicated Support
                  </p>
                  <p className="text-[11px] text-slate-500">Selaqui, Dehradun Since 2018</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Editorial Hero Index Row (Matches Reference: 01 — 02 03 | ↓ | Scroll to explore) */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pb-6 flex items-center justify-between text-[11.5px] font-medium text-slate-600">
          <div className="flex items-center gap-3 tabular-nums">
            <span className="font-bold text-[#071636]">01</span>
            <span className="w-5 h-px bg-slate-400" />
            <span className="text-slate-400">02</span>
            <span className="text-slate-400">03</span>
          </div>

          <button
            type="button"
            onClick={scrollToNext}
            aria-label="Scroll to loan services"
            className="w-8 h-12 rounded-full border border-slate-400/50 bg-white/45 backdrop-blur-sm flex items-center justify-center text-[#071636] hover:border-[#0A46A3] hover:bg-white transition-all cursor-pointer group"
          >
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          </button>

          <button
            type="button"
            onClick={scrollToNext}
            className="hover:text-[#0A46A3] transition-colors cursor-pointer"
          >
            Scroll to explore
          </button>
        </div>
      </div>

      {/* Banking Partners Marquee anchored cleanly below the Hero Mist */}
      <PartnerMarquee />
    </section>
  );
};

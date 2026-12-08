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
      <div className="relative min-h-screen flex flex-col justify-between pt-20 sm:pt-24 overflow-hidden">
        {/* Balanced Atmospheric Himalayan Peaks & Dehradun Foothills */}
        <motion.div
          style={{ y: bgY }}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        >
          <img
            src="/images/dehradun-hero.jpg"
            alt="Dehradun and Mussoorie Himalayan foothills in morning mist"
            className="w-full h-full object-cover object-center contrast-[1.05] saturate-[0.92] brightness-[1.01]"
          />
          {/* Balanced atmospheric veil: keeps snow peaks crisp while softening harsh contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#DCE6F3]/52 via-[#E9F0F8]/22 to-[#F4F8FD]/55" />
          {/* Editorial sky halos behind left & right headlines */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_44%_50%_at_16%_38%,rgba(244,248,255,0.62)_0%,rgba(244,248,255,0)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_46%_at_84%_38%,rgba(244,248,255,0.56)_0%,rgba(244,248,255,0)_100%)]" />
        </motion.div>

        {/* Balanced Valley Mist (softens lower foothills without burying mountains) */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-2%', '2%', '-2%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none select-none absolute inset-x-[-10%] bottom-[4%] h-36 z-[6]"
        >
          <div className="absolute left-[6%] bottom-3 w-[44%] h-28 rounded-full bg-white/55 blur-[48px]" />
          <div className="absolute right-[8%] bottom-3 w-[44%] h-28 rounded-full bg-white/55 blur-[48px]" />
        </motion.div>

        {/* Subtle Tactile Editorial Film Grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.025] mix-blend-multiply z-[7]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Large Sweeping Orbital Ring Behind Phone */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 900"
          fill="none"
          className="pointer-events-none hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] z-[8]"
        >
          <circle
            cx="450"
            cy="450"
            r="340"
            stroke="rgba(255, 255, 255, 0.78)"
            strokeWidth="1.25"
          />
        </svg>

        {/* Main 3-Column Editorial Hero Stage */}
        <div className="relative z-10 flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-6 lg:py-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-7 sm:gap-10 lg:gap-0">
          {/* LEFT COLUMN: Monumental Big Display Typography */}
          <div className="lg:col-span-4 relative z-10 flex flex-col items-start text-left">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.24em] text-slate-600 mb-3 sm:mb-4"
            >
              Secure &nbsp;•&nbsp; Transparent &nbsp;•&nbsp; Fast
            </motion.p>

            {/* Desktop Monumental Headline */}
            <div className="hidden lg:block lg:-mr-20">
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                  className="font-editorial italic font-normal text-[64px] xl:text-[78px] leading-[0.86] text-[#0A46A3] pl-10"
                >
                  Your
                </motion.p>
              </div>
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.06 }}
                  className="font-serif text-[92px] xl:text-[118px] 2xl:text-[130px] leading-[0.84] tracking-[-0.045em] font-medium bg-gradient-to-br from-[#071636] via-[#0B2D6E] to-[#0A46A3] bg-clip-text text-transparent pb-1"
                >
                  Financial
                </motion.h1>
              </div>
              <div className="overflow-hidden mt-2">
                <motion.p
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.14 }}
                  className="font-editorial italic text-[30px] xl:text-[38px] leading-[1.08] text-[#071636] font-medium whitespace-nowrap"
                >
                  Partner for a Better Tomorrow.
                </motion.p>
              </div>
            </div>

            {/* Mobile & Tablet Cohesive Big Headline */}
            <div className="lg:hidden w-full">
              <p className="font-editorial italic text-[38px] sm:text-[54px] leading-[0.9] text-[#0A46A3]">
                Your
              </p>
              <h1 className="font-serif text-[46px] sm:text-[74px] leading-[0.92] tracking-[-0.04em] font-medium bg-gradient-to-br from-[#071636] via-[#0B2D6E] to-[#0A46A3] bg-clip-text text-transparent pb-1">
                Financial Goals.
              </h1>
              <p className="font-editorial italic text-[28px] sm:text-[42px] leading-[1.05] text-[#0A46A3] font-semibold mt-0.5">
                Our Priority.
              </p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.24 }}
              className="mt-5 text-[14.5px] sm:text-[15.5px] text-slate-600 leading-relaxed max-w-[380px] relative z-30"
            >
              Simple, secure, and transparent loan solutions across 11+ banking partners
              in Dehradun — all in one place.
            </motion.p>

            {/* Primary Dark Sapphire Pill + Play Trigger */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.32 }}
              className="mt-5 sm:mt-7 w-full sm:w-auto flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 relative z-30"
            >
              <button
                type="button"
                onClick={onExploreLoans}
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 rounded-full bg-[#071636] hover:bg-[#0A46A3] text-white text-[13.5px] font-medium px-6 py-3.5 shadow-[0_14px_30px_rgba(7,22,54,0.22)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group overflow-hidden"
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

          {/* RIGHT COLUMN: Monumental "Goals. Our Priority." + Frosted Feature Stack */}
          <div className="lg:col-span-4 relative z-10 flex flex-col items-center lg:items-end text-center lg:text-right">
            <div className="hidden lg:block lg:-ml-16">
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.12 }}
                  className="font-serif text-[92px] xl:text-[118px] 2xl:text-[130px] leading-[0.84] tracking-[-0.045em] font-medium bg-gradient-to-br from-[#071636] via-[#0B2D6E] to-[#0A46A3] bg-clip-text text-transparent pb-1"
                >
                  Goals.
                </motion.p>
              </div>

              <div className="overflow-hidden mt-1">
                <motion.p
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.2 }}
                  className="font-editorial italic text-[54px] xl:text-[68px] 2xl:text-[74px] leading-[0.96] text-[#0A46A3] font-medium whitespace-nowrap"
                >
                  Our Priority.
                </motion.p>
              </div>
            </div>

            {/* Minimal Frosted 3-Pillar Feature Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.34 }}
              className="lg:mt-8 w-full sm:max-w-[340px] lg:max-w-[295px] rounded-2xl bg-white/80 backdrop-blur-md border border-white/90 shadow-[0_16px_40px_rgba(7,22,54,0.08)] p-4 sm:p-4.5 text-left grid grid-cols-1 gap-3 relative z-30"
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

        {/* FOREGROUND VALLEY CLOUD VEIL */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-32 sm:h-36 z-[25] overflow-hidden"
        >
          <motion.div
            animate={{ x: ['0%', '3%', '0%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-[-10%] bottom-0 h-full"
          >
            <div className="absolute -left-10 -bottom-10 w-[40%] h-32 rounded-full bg-white/85 blur-[32px]" />
            <div className="absolute left-[24%] -bottom-12 w-[34%] h-28 rounded-full bg-[#F8FAFF]/90 blur-[28px]" />
            <div className="absolute -right-8 -bottom-10 w-[38%] h-32 rounded-full bg-white/85 blur-[32px]" />
          </motion.div>

          {/* Clean white ground mist transition */}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/85 to-transparent" />
        </div>

        {/* Bottom Editorial Hero Index Row (above cloud veil z-30) */}
        <div className="relative z-30 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pb-6 flex items-center justify-between text-[11.5px] font-medium text-slate-600">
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
            className="w-8 h-12 rounded-full border border-slate-400/50 bg-white/65 backdrop-blur-sm flex items-center justify-center text-[#071636] hover:border-[#0A46A3] hover:bg-white transition-all cursor-pointer group"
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

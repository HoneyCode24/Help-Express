import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CLIENT_EXPERIENCES } from '../data/loansData';

interface TestimonialsSectionProps {
  onOpenConsult: (topic?: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onOpenConsult,
}) => {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 lg:py-32 bg-ice-atmosphere border-t border-slate-200/60 relative overflow-x-clip"
    >
      {/* Subtle 2D Sapphire Arc & Watermark Number */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
      >
        <circle cx="760" cy="340" r="390" stroke="#C5D6F2" strokeWidth="1" />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-12 top-28 font-serif text-[120px] leading-none text-[#D3DEF0]/70 select-none"
      >
        05
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between border-b border-slate-900/10 pb-3 mb-12 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          <span>05 / Client Experiences</span>
          <span className="hidden sm:inline">Real Uttarakhand Borrowers · Verified Journeys</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 flex flex-col justify-between lg:min-h-[420px]">
            <div>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none select-none absolute left-[2px] top-[2px] font-serif text-[40px] sm:text-[52px] leading-[1.0] tracking-[-0.03em] font-medium text-transparent"
                  style={{ WebkitTextStroke: '1px rgba(10, 70, 163, 0.14)' }}
                >
                  Trust, built
                  <br />
                  one journey
                </span>
                <div className="overflow-hidden relative">
                  <motion.h2
                    initial={{ y: '105%' }}
                    whileInView={{ y: '0%' }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                    className="font-serif text-[40px] sm:text-[52px] leading-[1.0] tracking-[-0.03em] font-medium bg-gradient-to-br from-[#071636] via-[#0B2D6E] to-[#0A46A3] bg-clip-text text-transparent pb-1"
                  >
                    Trust, built
                    <br />
                    one journey
                  </motion.h2>
                </div>

                <div className="overflow-hidden relative inline-block">
                  <motion.p
                    initial={{ y: '105%' }}
                    whileInView={{ y: '0%' }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.08 }}
                    className="font-editorial italic text-[40px] sm:text-[52px] leading-[1.02] text-[#0A46A3] font-semibold"
                  >
                    at a time<span className="text-[#2563EB]">.</span>
                  </motion.p>
                  <svg
                    viewBox="0 0 180 12"
                    fill="none"
                    className="w-40 sm:w-48 h-3 mt-0.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 8.5C52 2.5 124 2.5 174 7.5"
                      stroke="#2563EB"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              <p className="mt-5 text-[15px] text-slate-600 leading-relaxed max-w-xs">
                Hear how clear guidance and personal support made the process easier.
              </p>

              <button
                type="button"
                onClick={() => onOpenConsult('Talk to Our Team')}
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#0A46A3] hover:bg-[#07357D] text-white text-[14px] font-medium px-6 py-3.5 shadow-[0_14px_30px_rgba(10,70,163,0.25)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group overflow-hidden"
              >
                <span>Talk to our team</span>
                <span className="relative w-4 h-4 overflow-hidden inline-flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 absolute transition-transform duration-300 group-hover:translate-x-5" />
                  <ArrowRight className="w-4 h-4 absolute -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
                </span>
              </button>
            </div>

            <p className="mt-10 lg:mt-0 pl-3 border-l border-slate-400 text-[11px] text-slate-500">
              Client feedback shown subject to verification.
            </p>
          </div>

          {/* RIGHT COLUMN: Mobile Snap-Swipe Carousel + Desktop Asymmetric Grid */}
          <div className="lg:col-span-8">
            {/* Mobile Snap Carousel (<md) */}
            <div className="md:hidden">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0A46A3] mb-3">
                <span>Client Stories</span>
                <span>Swipe →</span>
              </div>
              <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4">
                {CLIENT_EXPERIENCES.map((item) => (
                  <blockquote
                    key={item.id}
                    className="w-[84vw] sm:w-[68vw] shrink-0 snap-center rounded-[22px] bg-white border border-[#DCE5F5] shadow-[0_12px_32px_rgba(7,22,54,0.06)] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-serif text-[34px] leading-none text-[#C5D6F2] block">
                        “
                      </span>
                      <p className="mt-1 font-serif text-[17.5px] leading-[1.45] text-[#071636]">
                        {item.quote}
                      </p>
                    </div>
                    <footer className="mt-6 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.16em] text-slate-600 uppercase">
                      <span className="w-5 h-px bg-[#2563EB]" />
                      <span>{item.author}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            {/* Tablet & Desktop Asymmetric Editorial Quote Cards (md+) */}
            <div className="hidden md:block space-y-6">
              <motion.blockquote
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
                className="lg:w-[82%] lg:ml-auto rounded-[24px] bg-white/95 border border-[#DCE5F5] shadow-[0_18px_48px_rgba(7,22,54,0.06)] p-8 sm:p-10"
              >
                <span className="font-serif text-[44px] leading-none text-[#C5D6F2] block">
                  “
                </span>
                <p className="mt-1 font-serif text-[21px] sm:text-[24px] leading-[1.4] text-[#071636]">
                  {CLIENT_EXPERIENCES[0].quote}
                </p>
                <footer className="mt-6 flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.16em] text-slate-600 uppercase">
                  <span className="w-5 h-px bg-[#2563EB]" />
                  <span>{CLIENT_EXPERIENCES[0].author}</span>
                </footer>
              </motion.blockquote>

              <div className="grid grid-cols-2 gap-6">
                {CLIENT_EXPERIENCES.slice(1).map((item, idx) => (
                  <motion.blockquote
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: 0.1 + idx * 0.08 }}
                    className="rounded-[24px] bg-white/95 border border-[#DCE5F5] shadow-[0_14px_40px_rgba(7,22,54,0.05)] p-7 sm:p-8 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-serif text-[36px] leading-none text-[#C5D6F2] block">
                        “
                      </span>
                      <p className="mt-1 font-serif text-[17.5px] leading-[1.45] text-[#071636]">
                        {item.quote}
                      </p>
                    </div>

                    <footer className="mt-6 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.16em] text-slate-600 uppercase">
                      <span className="w-5 h-px bg-[#2563EB]" />
                      <span>{item.author}</span>
                    </footer>
                  </motion.blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

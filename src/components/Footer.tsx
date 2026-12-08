import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BANKING_PARTNERS } from '../data/loansData';

const CURRENT_YEAR = new Date().getFullYear();
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface FooterProps {
  onSelectLoanProduct: (id: string) => void;
  onOpenConsult: (topic?: string) => void;
  onOpenLegal: (doc: 'privacy' | 'terms' | 'disclaimer') => void;
}

const SocialCircle: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <a
    href="#contact"
    onClick={(e) => e.preventDefault()}
    aria-label={label}
    className="w-9 h-9 rounded-full border border-[#CBD6EA] bg-white hover:border-[#0B4D35] hover:bg-[#0B4D35] hover:text-white text-[#0B1528] flex items-center justify-center text-[11px] font-bold transition-all duration-200 shadow-2xs"
  >
    {children}
  </a>
);

export const Footer: React.FC<FooterProps> = ({
  onSelectLoanProduct,
  onOpenConsult,
  onOpenLegal,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative bg-ice-atmosphere border-t border-slate-200/70 pt-16 sm:pt-28 pb-8 overflow-x-clip"
    >
      {/* Subtle 2D Architectural Orbital Arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 600"
        fill="none"
        className="pointer-events-none absolute top-0 inset-x-0 w-full opacity-55"
      >
        <circle cx="1180" cy="140" r="340" stroke="#CBD8EE" strokeWidth="1" />
        <circle
          cx="1180"
          cy="140"
          r="240"
          stroke="#DFC78B"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
      </svg>

      {/* Subtle Tactile Editorial Film Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.024] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Architectural Index Rule */}
        <div className="flex items-center justify-between border-b border-slate-900/10 pb-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          <span>06 / Advisory &amp; Connect</span>
          <span className="hidden sm:inline">30.36° N · Chakrata Road, Selaqui, Dehradun</span>
        </div>

        {/* STAGE 1: LIGHT EDITORIAL CONVERSION BANNER */}
        <div className="py-14 sm:py-16 border-b border-slate-900/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="font-editorial italic text-[22px] sm:text-[26px] text-[#0B4D35] font-medium">
              Jaroorat aapki, saath humara.
            </p>
            <div className="relative mt-2">
              <span
                aria-hidden="true"
                className="hidden sm:block pointer-events-none select-none absolute left-[2px] top-[2px] font-serif text-[44px] sm:text-[60px] xl:text-[70px] leading-[0.98] tracking-[-0.03em] font-medium text-transparent"
                style={{ WebkitTextStroke: '1px rgba(11, 77, 53, 0.14)' }}
              >
                Ready for a clearer
              </span>
              <div className="overflow-hidden relative">
                <motion.h2
                  initial={{ y: '105%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
                  className="font-serif text-[36px] sm:text-[56px] xl:text-[70px] leading-[0.98] tracking-[-0.03em] font-medium bg-gradient-to-br from-[#071121] via-[#102A43] to-[#0B4D35] bg-clip-text text-transparent pb-1"
                >
                  Ready for a clearer{' '}
                  <span className="font-editorial italic text-[#0B4D35] font-semibold relative inline-block">
                    loan journey<span className="text-[#D4A12A]">?</span>
                    <svg
                      viewBox="0 0 220 12"
                      fill="none"
                      className="w-full h-3 mt-0.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 8.5C64 2.5 148 2.5 214 7.5"
                        stroke="#D4A12A"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </motion.h2>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-5">
            <p className="text-[14.5px] text-slate-600 leading-relaxed lg:text-right max-w-md">
              Speak directly with our Selaqui, Dehradun advisory desk for a soft,
              zero-obligation screening across all 11 partner banks.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenConsult('Final Footer Consultation')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0B4D35] hover:bg-[#073826] text-white text-[14px] font-medium px-6 py-3.5 shadow-[0_14px_30px_rgba(11,77,53,0.22)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group overflow-hidden"
              >
                <span>Start Free Eligibility Check</span>
                <span className="relative w-4 h-4 overflow-hidden inline-flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 absolute transition-transform duration-300 group-hover:translate-x-5" />
                  <ArrowRight className="w-4 h-4 absolute -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
                </span>
              </button>

              <a
                href="tel:+911352698000"
                className="inline-flex items-center gap-2 rounded-full border border-[#CBD6EA] bg-white hover:border-[#0B4D35] text-[#0B1528] text-[13.5px] font-semibold px-5 py-3.5 transition-colors tabular-nums shadow-xs"
              >
                <Phone className="w-4 h-4 text-[#0B4D35]" />
                <span>+91 135 269 8000</span>
              </a>
            </div>
          </div>
        </div>

        {/* STAGE 2: 5-COLUMN LIGHT EDITORIAL DIRECTORY + NEWSLETTER */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand + Local Address */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <BrandMark size={28} />
              <div>
                <span className="font-serif text-[22px] font-semibold text-[#0B1528] block leading-none">
                  Help Express
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Financial Advisory · Est. 2018
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-[13px] text-slate-600">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0B4D35] shrink-0 mt-0.5" />
                <span>
                  Chakrata Road, Near Pharma City Chowk, Selaqui, Dehradun, Uttarakhand
                  248011
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0B4D35] shrink-0" />
                <span>Mon–Sat · 9:30 AM – 7:00 PM IST</span>
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <SocialCircle label="Instagram">IG</SocialCircle>
              <SocialCircle label="YouTube">YT</SocialCircle>
              <SocialCircle label="LinkedIn">in</SocialCircle>
              <SocialCircle label="X">𝕏</SocialCircle>
            </div>
          </div>

          {/* LOANS */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0B1528]">
              Loans
            </h3>
            <span className="block w-5 h-[2px] bg-[#D4A12A] mt-2 mb-4" />
            <ul className="space-y-2.5 text-[13.5px] text-slate-600">
              {[
                { id: 'personal-loan', label: 'Personal Loan' },
                { id: 'business-loan', label: 'Business Loan' },
                { id: 'home-loan', label: 'Home Loan' },
                { id: 'lap', label: 'Loan Against Property' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectLoanProduct(item.id)}
                    className="hover:text-[#0B4D35] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0B1528]">
              Company
            </h3>
            <span className="block w-5 h-[2px] bg-[#D4A12A] mt-2 mb-4" />
            <ul className="space-y-2.5 text-[13.5px] text-slate-600">
              <li>
                <a href="#process" className="hover:text-[#0B4D35] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#0B4D35] transition-colors">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#0B4D35] transition-colors">
                  Client Stories
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConsult('Contact Advisory Desk')}
                  className="hover:text-[#0B4D35] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* STAY UPDATED */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0B1528]">
              Stay Updated
            </h3>
            <span className="block w-5 h-[2px] bg-[#D4A12A] mt-2 mb-4" />
            <p className="text-[13.5px] text-slate-600 leading-relaxed">
              Receive RBI repo-rate updates, bank ROI drops, and MSME credit insights
              directly in your inbox.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex items-center rounded-full bg-white border border-[#D4DFEF] focus-within:border-[#0B4D35] p-1.5 pl-4 shadow-sm transition-colors"
            >
              <Mail className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email address"
                className="w-full text-[13px] text-[#0B1528] placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="w-9 h-9 rounded-full bg-[#0B4D35] hover:bg-[#073826] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                {subscribed ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-[12px] font-medium text-[#0B4D35]">
                Subscribed — thank you for joining Help Express updates.
              </p>
            )}
          </div>
        </div>

        {/* STAGE 3: MONUMENTAL WHITE-ICE DISPLAY WATERMARK */}
        <div
          aria-hidden="true"
          className="select-none pointer-events-none text-center overflow-hidden pt-2 pb-4"
        >
          <span
            className="font-serif font-medium tracking-[-0.04em] text-[13.2vw] xl:text-[188px] leading-[0.84] whitespace-nowrap block bg-gradient-to-b from-white via-white/80 to-white/10 bg-clip-text text-transparent"
            style={{ WebkitTextStroke: '1px rgba(11, 21, 40, 0.06)' }}
          >
            Help Express
          </span>
        </div>

        {/* STAGE 4: BANKING PARTNERS STRIP */}
        <div className="py-5 border-t border-slate-300/70 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0B1528] shrink-0">
            Our Banking Partners
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {BANKING_PARTNERS.map((p) => (
              <span
                key={p.id}
                className="text-[12.5px] font-bold tracking-tight text-slate-500 hover:text-[var(--brand-color)] transition-colors cursor-default"
                style={{ '--brand-color': p.accentColor } as React.CSSProperties}
              >
                {p.shortTag}
              </span>
            ))}
          </div>
        </div>

        {/* STAGE 5: LEGAL BAR + BACK TO TOP */}
        <div className="pt-5 border-t border-slate-300/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-slate-600">
          <p>
            © {CURRENT_YEAR} Help Express Financial Services. Authorized Loan Advisory
            Partner.
          </p>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#0B1528] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#0B1528] transition-colors cursor-pointer"
              >
                Terms
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={() => onOpenLegal('disclaimer')}
                className="hover:text-[#0B1528] transition-colors cursor-pointer"
              >
                Disclaimer
              </button>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-9 h-9 rounded-full border border-[#CBD6EA] bg-white hover:bg-[#0B4D35] hover:border-[#0B4D35] hover:text-white text-[#0B1528] flex items-center justify-center transition-all cursor-pointer group shadow-xs"
            >
              <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { BrandLockup } from './BrandMark';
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
    className="w-10 h-10 rounded-full border border-[#CBD6EA] bg-white hover:border-[#0A46A3] hover:bg-[#0A46A3] hover:text-white text-[#071636] flex items-center justify-center text-[12px] font-bold transition-all duration-200 shadow-xs"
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
      className="relative bg-ice-atmosphere border-t border-slate-200/70 pt-20 sm:pt-28 pb-10 overflow-x-clip"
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
          stroke="#93C5FD"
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

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Architectural Index Rule */}
        <div className="flex items-center justify-between border-b border-slate-900/10 pb-3.5 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          <span>06 / Advisory &amp; Connect</span>
          <span className="hidden sm:inline">30.36° N · Chakrata Road, Selaqui, Dehradun</span>
        </div>

        {/* STAGE 1: ARCHITECTURAL WHITE CONVERSION STAGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="mt-10 relative rounded-[28px] bg-white border border-[#D4DFEF] shadow-[0_26px_75px_-16px_rgba(7,22,54,0.1)] p-7 sm:p-12 lg:p-14 overflow-hidden"
        >
          {/* Top Cobalt-to-Sky Accent Bar */}
          <span
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#071636] via-[#0A46A3] to-[#38BDF8]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="font-editorial italic text-[26px] sm:text-[32px] text-[#0A46A3] font-medium">
                Jaroorat aapki, saath humara.
              </p>

              <div className="relative mt-2">
                <div className="overflow-hidden relative">
                  <h2 className="font-serif text-[40px] sm:text-[58px] xl:text-[72px] leading-[0.98] tracking-[-0.03em] font-medium bg-gradient-to-br from-[#071636] via-[#0B2D6E] to-[#0A46A3] bg-clip-text text-transparent pb-1">
                    Ready for a clearer{' '}
                    <span className="font-editorial italic text-[#0A46A3] font-semibold relative inline-block">
                      loan journey<span className="text-[#2563EB]">?</span>
                      <svg
                        viewBox="0 0 220 12"
                        fill="none"
                        className="w-full h-3 mt-0.5"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 8.5C64 2.5 148 2.5 214 7.5"
                          stroke="#2563EB"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </h2>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-6">
              <p className="text-[16px] sm:text-[17px] text-slate-600 leading-relaxed lg:text-right max-w-md">
                Speak directly with our Selaqui, Dehradun advisory desk for a soft,
                zero-obligation screening across all 11 partner banks.
              </p>

              <div className="w-full lg:w-auto flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onOpenConsult('Final Footer Consultation')}
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 rounded-full bg-[#0A46A3] hover:bg-[#07357D] text-white text-[15px] font-semibold px-7 py-4 shadow-[0_14px_30px_rgba(10,70,163,0.26)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group overflow-hidden"
                >
                  <span>Start Free Eligibility Check</span>
                  <span className="relative w-4 h-4 overflow-hidden inline-flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 absolute transition-transform duration-300 group-hover:translate-x-5" />
                    <ArrowRight className="w-4 h-4 absolute -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
                  </span>
                </button>

                <a
                  href="tel:+911352698000"
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 rounded-full border border-[#CBD6EA] bg-[#F6F9FE] hover:border-[#0A46A3] hover:bg-white text-[#071636] text-[15px] font-semibold px-6 py-4 transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0A46A3]" />
                  <span>+91 135 269 8000</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* STAGE 2: HIGH-READABILITY EDITORIAL DIRECTORY + NEWSLETTER CARD */}
        <div className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Lockup + Selaqui Address */}
          <div className="lg:col-span-4">
            <BrandLockup showTagline size="lg" />

            <div className="mt-6 space-y-3.5 text-[15px] sm:text-[15.5px] text-slate-600 leading-relaxed">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0A46A3] shrink-0 mt-0.5" />
                <span>
                  Chakrata Road, Near Pharma City Chowk, Selaqui, Dehradun, Uttarakhand
                  248011
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#0A46A3] shrink-0" />
                <span>Mon–Sat · 9:30 AM – 7:00 PM IST</span>
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3">
              <SocialCircle label="Instagram">IG</SocialCircle>
              <SocialCircle label="YouTube">YT</SocialCircle>
              <SocialCircle label="LinkedIn">in</SocialCircle>
              <SocialCircle label="X">𝕏</SocialCircle>
            </div>
          </div>

          {/* LOANS + COMPANY side-by-side on mobile */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#071636]">
              Loans
            </h3>
            <span className="block w-6 h-[2px] bg-[#2563EB] mt-2 mb-5" />
            <ul className="space-y-3 text-[15px] sm:text-[16px] font-medium text-slate-600">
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
                    className="inline-flex items-center gap-1 hover:text-[#0A46A3] transition-colors cursor-pointer group text-left"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all hidden sm:inline" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY & TOOLS */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#071636]">
              Company
            </h3>
            <span className="block w-6 h-[2px] bg-[#2563EB] mt-2 mb-5" />
            <ul className="space-y-3 text-[15px] sm:text-[16px] font-medium text-slate-600">
              <li>
                <a href="#calculator" className="hover:text-[#0A46A3] transition-colors">
                  EMI Calculator
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#0A46A3] transition-colors">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#0A46A3] transition-colors">
                  Client Stories
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConsult('Contact Advisory Desk')}
                  className="hover:text-[#0A46A3] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>
          </div>

          {/* STAY UPDATED CARD */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-white/90 border border-[#D4DFEF] p-6 sm:p-7 shadow-[0_14px_40px_rgba(7,22,54,0.05)]">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#071636]">
                Stay Updated
              </h3>
              <span className="block w-6 h-[2px] bg-[#2563EB] mt-2 mb-4" />
              <p className="text-[15px] text-slate-600 leading-relaxed">
                Receive RBI repo-rate updates, bank ROI drops, and MSME credit insights
                directly in your inbox.
              </p>

              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex items-center rounded-full bg-[#F6F9FE] border border-[#D4DFEF] focus-within:border-[#0A46A3] focus-within:bg-white p-1.5 pl-4 transition-colors"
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
                  className="w-full text-[14.5px] text-[#071636] placeholder:text-slate-400 focus:outline-none bg-transparent"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-10 h-10 rounded-full bg-[#0A46A3] hover:bg-[#07357D] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  {subscribed ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </form>
              {subscribed && (
                <p className="mt-2.5 text-[13px] font-medium text-[#0A46A3]">
                  Subscribed — thank you for joining Help Express updates.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* STAGE 3: FULL-WIDTH HIGH-CONTRAST EDITORIAL WORDMARK */}
        <div
          aria-hidden="true"
          className="select-none pointer-events-none w-screen relative left-1/2 -translate-x-1/2 text-center overflow-hidden pt-3 pb-4 px-2"
        >
          <span
            className="font-serif font-semibold tracking-[-0.04em] text-[15vw] leading-[0.86] whitespace-nowrap block bg-gradient-to-b from-[#071636]/30 via-[#0A46A3]/20 to-[#0A46A3]/[0.05] bg-clip-text text-transparent"
            style={{ WebkitTextStroke: '1.25px rgba(10, 70, 163, 0.22)' }}
          >
            Help Express
          </span>
        </div>

        {/* STAGE 4: BANKING PARTNERS STRIP */}
        <div className="py-6 border-t border-slate-300/70 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#071636] shrink-0">
            Our Banking Partners
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {BANKING_PARTNERS.map((p) => (
              <span
                key={p.id}
                className="text-[14px] sm:text-[14.5px] font-bold tracking-tight text-slate-500 hover:text-[var(--brand-color)] transition-colors cursor-default"
                style={{ '--brand-color': p.accentColor } as React.CSSProperties}
              >
                {p.shortTag}
              </span>
            ))}
          </div>
        </div>

        {/* STAGE 5: LEGAL BAR + BACK TO TOP */}
        <div className="pt-6 border-t border-slate-300/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] sm:text-[14px] text-slate-600">
          <p>
            © {CURRENT_YEAR} Help Express Financial Services. Your Loan Destination.
          </p>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#071636] transition-colors cursor-pointer font-medium"
              >
                Privacy Policy
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#071636] transition-colors cursor-pointer font-medium"
              >
                Terms
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={() => onOpenLegal('disclaimer')}
                className="hover:text-[#071636] transition-colors cursor-pointer font-medium"
              >
                Disclaimer
              </button>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-11 h-11 rounded-full border border-[#CBD6EA] bg-white hover:bg-[#0A46A3] hover:border-[#0A46A3] hover:text-white text-[#071636] flex items-center justify-center transition-all cursor-pointer group shadow-xs"
            >
              <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, FileText, Landmark, ShieldCheck, X } from 'lucide-react';
import { formatINR } from '../utils/emi';
import { BrandLockup } from './BrandMark';

interface ConsultModalProps {
  open: boolean;
  topic: string;
  presetAmount: number;
  presetTenureMonths: number;
  onClose: () => void;
}

export const ConsultModal: React.FC<ConsultModalProps> = ({
  open,
  topic,
  presetAmount,
  presetTenureMonths,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Dehradun / Selaqui');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl"
          >
            <div className="px-7 pt-6 pb-5 bg-gradient-to-br from-[#071636] to-[#0A46A3] text-white flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <BrandLockup size="sm" tone="light" />
                  <span className="text-[10.5px] font-semibold uppercase tracking-widest text-[#BAE6FD] bg-white/10 px-2.5 py-0.5 rounded-full">
                    {topic}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-[26px] font-semibold leading-tight">
                  Get your 11-bank rate comparison
                </h3>
                <p className="mt-1 text-xs text-blue-100/80 tabular-nums">
                  Selected plan: {formatINR(presetAmount)} · {presetTenureMonths} months
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-[#EFF6FF] text-[#0A46A3] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="mt-4 font-serif text-2xl font-semibold text-[#071636]">
                  Request Received
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                  Thank you, <span className="font-semibold text-[#071636]">{name || 'valued client'}</span>.
                  Our Selaqui, Dehradun senior loan advisor will call you within 30 minutes
                  with tailored offers for {formatINR(presetAmount)}.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 rounded-full bg-[#0A46A3] text-white text-sm font-semibold px-6 py-2.5 cursor-pointer"
                >
                  Back to Homepage
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-7 space-y-4">
                <div>
                  <label htmlFor="consult-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Vikram Singh Chauhan"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A46A3]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="consult-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      id="consult-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98370 XXXXX"
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#0A46A3]"
                    />
                  </div>
                  <div>
                    <label htmlFor="consult-city" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      City / Area
                    </label>
                    <input
                      id="consult-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A46A3]"
                    />
                  </div>
                </div>

                <p className="text-[11.5px] text-slate-500">
                  Soft preliminary assessment only — we never submit a hard CIBIL pull
                  without your explicit consent.
                </p>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#0A46A3] hover:bg-[#07357D] text-white font-semibold text-sm py-3 shadow-lg transition-colors cursor-pointer"
                >
                  Request Expert Callback
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface HowItWorksModalProps {
  open: boolean;
  onClose: () => void;
  onStartEligibility: () => void;
}

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({
  open,
  onClose,
  onStartEligibility,
}) => {
  const chapters = [
    {
      step: 'Step 01 · 10 Minutes',
      icon: <FileText className="w-5 h-5 text-[#0A46A3]" />,
      title: 'Share Your Goal Once',
      body: 'Tell us your requirement—Home, Business/MSME, LAP, or Personal—and basic income profile without visiting multiple branches.',
    },
    {
      step: 'Step 02 · Same Day',
      icon: <Landmark className="w-5 h-5 text-[#0A46A3]" />,
      title: '11-Lender Matched Shortlist',
      body: 'We benchmark PNB, ICICI HFC, IDFC First, Tata Capital, and 7 more partners to show exact ROI, processing fee, and EMI upfront.',
    },
    {
      step: 'Step 03 · 48–72 Hrs',
      icon: <ShieldCheck className="w-5 h-5 text-[#0A46A3]" />,
      title: 'Doorstep Closure in Dehradun',
      body: 'Our Selaqui & Dehradun team coordinates valuation, legal checks, and bank sanction directly until funds reach your account.',
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl p-5 sm:p-9"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                  How Help Express Works
                </p>
                <h3 className="mt-1.5 font-serif text-[28px] font-semibold text-[#071636]">
                  From inquiry to disbursal in 3 transparent steps
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-slate-700" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {chapters.map((ch) => (
                <div
                  key={ch.step}
                  className="rounded-2xl bg-[#F5F8FF] border border-[#DCE5F5] p-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0A46A3]/10 flex items-center justify-center">
                    {ch.icon}
                  </div>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    {ch.step}
                  </p>
                  <h4 className="mt-1 font-serif text-lg font-semibold text-[#071636]">
                    {ch.title}
                  </h4>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{ch.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-between gap-4 pt-5 border-t border-slate-100">
              <p className="font-editorial italic text-lg text-[#0A46A3]">
                Jaroorat aapki, saath humara.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartEligibility();
                }}
                className="rounded-full bg-[#0A46A3] hover:bg-[#07357D] text-white text-sm font-semibold px-5 py-2.5 cursor-pointer"
              >
                Start Free Check →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export type LegalDocType = 'privacy' | 'terms' | 'disclaimer' | null;

const LEGAL_COPY: Record<
  Exclude<LegalDocType, null>,
  { eyebrow: string; title: string; paragraphs: string[] }
> = {
  privacy: {
    eyebrow: 'Data Protection & Consent',
    title: 'Privacy Policy',
    paragraphs: [
      'Help Express Financial Services collects contact and financial profile details solely to evaluate loan eligibility across our partner banking and NBFC desks.',
      'We never sell your phone number or documents to third-party telemarketers, and we never initiate a hard credit bureau pull without your explicit written or OTP consent.',
    ],
  },
  terms: {
    eyebrow: 'Advisory Engagement',
    title: 'Terms & Conditions',
    paragraphs: [
      'All interest rates, EMI figures, and turnaround estimates presented on this website are illustrative benchmarks based on partner lender slabs.',
      'Final loan approval, sanctioned principal, interest rate, tenure, and processing charges are determined exclusively by the respective bank or NBFC.',
    ],
  },
  disclaimer: {
    eyebrow: 'Regulatory Transparency',
    title: 'Advisory Disclaimer',
    paragraphs: [
      'Help Express is an authorized financial advisory and loan distribution partner operating from Selaqui, Dehradun, Uttarakhand. We are not a bank or deposit-taking NBFC.',
      'Borrowers are encouraged to review the final Key Fact Statement (KFS) and sanction letter directly issued by the lending institution prior to execution.',
    ],
  },
};

export const LegalInfoModal: React.FC<{
  doc: LegalDocType;
  onClose: () => void;
}> = ({ doc, onClose }) => {
  const info = doc ? LEGAL_COPY[doc] : null;
  return (
    <AnimatePresence>
      {info && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                  {info.eyebrow}
                </p>
                <h3 className="mt-1 font-serif text-[26px] font-semibold text-[#071636]">
                  {info.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close legal notice"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-slate-700" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
              {info.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#0A46A3] text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

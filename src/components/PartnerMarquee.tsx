import React from 'react';
import { ArrowDown } from 'lucide-react';
import { BANKING_PARTNERS, type BankingPartner } from '../data/loansData';

/**
 * Renders each bank with a distinct typographic character in muted monochrome
 * that illuminates into its authentic brand accent on hover.
 */
const PartnerTypographicLockup: React.FC<{ partner: BankingPartner }> = ({
  partner,
}) => {
  const renderMark = () => {
    switch (partner.id) {
      case 'pnb':
        return (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-[4px] bg-slate-400/75 group-hover:bg-[#A20A3A] text-white text-[9px] font-serif font-bold flex items-center justify-center transition-colors">
              प
            </span>
            <span className="font-serif font-bold text-[15px] tracking-tight lowercase">
              pnb
            </span>
          </span>
        );
      case 'idfc':
        return (
          <span className="inline-flex items-center border border-slate-300 group-hover:border-[#9D1D27] rounded px-1.5 py-0.5 text-[10.5px] font-extrabold tracking-tight transition-colors">
            IDFC FIRST
          </span>
        );
      case 'bandhan':
        return (
          <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-[13px] tracking-tight">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400/80 group-hover:bg-[#D71920] transition-colors" />
            Bandhan Bank
          </span>
        );
      case 'smfg':
        return (
          <span className="inline-flex items-center gap-1 font-sans font-bold text-[13px] tracking-wide">
            <span className="w-2 h-3 bg-slate-400/80 group-hover:bg-[#006837] skew-x-[-14deg] transition-colors" />
            SMFG
          </span>
        );
      case 'chola':
        return (
          <span className="font-serif font-bold text-[15px] tracking-tight">
            Chola
          </span>
        );
      case 'piramal':
        return (
          <span className="font-sans font-semibold text-[13.5px] tracking-tight">
            Piramal <span className="font-normal opacity-75">Finance</span>
          </span>
        );
      case 'icici-hfc':
        return (
          <span className="font-sans italic font-extrabold text-[13px] tracking-tight">
            ICICI HFC
          </span>
        );
      case 'kotak':
        return (
          <span className="inline-flex items-center gap-1.5 font-sans font-extrabold text-[14px] tracking-tight lowercase">
            <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-400 group-hover:border-[#ED1C24] transition-colors" />
            kotak
          </span>
        );
      case 'axis':
        return (
          <span className="font-sans font-extrabold text-[12px] tracking-[0.14em] uppercase">
            AXIS BANK
          </span>
        );
      case 'finnable':
        return (
          <span className="font-sans font-bold text-[12.5px] tracking-[0.12em] uppercase">
            FINNABLE
          </span>
        );
      case 'tata':
        return (
          <span className="font-sans font-bold text-[11.5px] tracking-[0.16em] uppercase">
            TATA CAPITAL
          </span>
        );
      default:
        return <span className="font-semibold text-[13px]">{partner.shortTag}</span>;
    }
  };

  return (
    <div
      className="group inline-flex items-center px-3 py-1.5 rounded-full text-slate-500 hover:text-[var(--brand-color)] transition-colors duration-200 cursor-default select-none whitespace-nowrap"
      style={{ '--brand-color': partner.accentColor } as React.CSSProperties}
      title={partner.name}
    >
      {renderMark()}
    </div>
  );
};

export const PartnerMarquee: React.FC = () => {
  const scrollToNext = () => {
    const el = document.querySelector('#loans');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative z-20 w-full bg-white border-t border-slate-200/80">
      <div className="sm:hidden pt-2.5 pb-0.5 text-center">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
          Our Banking Partners
        </span>
      </div>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-14 sm:h-16 flex items-center justify-between gap-4">
        <div className="shrink-0 pr-5 border-r border-slate-200 hidden sm:flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0A46A3]" />
          <span className="text-[12px] font-semibold text-[#071636] tracking-tight whitespace-nowrap">
            Our Banking Partners
          </span>
        </div>

        <div className="marquee-wrapper relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="animate-marquee flex items-center gap-5">
            {[...BANKING_PARTNERS, ...BANKING_PARTNERS].map((partner, idx) => (
              <PartnerTypographicLockup key={`${partner.id}-${idx}`} partner={partner} />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToNext}
          className="shrink-0 pl-5 border-l border-slate-200 hidden md:inline-flex items-center gap-2.5 text-[12px] font-medium text-slate-600 hover:text-[#0A46A3] transition-colors cursor-pointer group"
        >
          <span>Scroll to explore</span>
          <span className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-[#0A46A3] group-hover:bg-[#0A46A3] group-hover:text-white transition-all overflow-hidden relative">
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
        </button>
      </div>
    </div>
  );
};

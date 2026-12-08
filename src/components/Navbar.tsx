import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, MapPin, Menu, Phone, X } from 'lucide-react';
import { BrandLockup } from './BrandMark';
import { LOAN_CHAPTERS } from '../data/loansData';

interface NavbarProps {
  onOpenConsult: (presetTopic?: string) => void;
  onSelectLoanProduct: (productId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#hero', sectionId: 'hero' },
  { id: 'loans', label: 'Loans', href: '#loans', sectionId: 'loans', hasDropdown: true },
  { id: 'calculator', label: 'EMI Calculator', href: '#calculator', sectionId: 'calculator' },
  { id: 'about', label: 'About', href: '#process', sectionId: 'process' },
  { id: 'contact', label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenConsult,
  onSelectLoanProduct,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [loansOpen, setLoansOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].sectionId);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string, href: string) => {
    setActiveNav(id);
    setLoansOpen(false);
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_6px_24px_rgba(7,22,54,0.06)]'
          : 'py-4 sm:py-5 bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-3">
        {/* Brand Lockup + Location Anchor */}
        <div className="flex items-center gap-3.5 relative">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', '#hero');
            }}
            className="transition-transform duration-300 hover:scale-[1.02] shrink-0"
            aria-label="Help Express Home"
          >
            <BrandLockup size="md" />
          </a>

          <span className="hidden md:inline-block h-4 w-px bg-slate-900/15" />

          <button
            type="button"
            onClick={() => setLocationOpen((prev) => !prev)}
            className="hidden md:inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600 hover:text-[#0A46A3] transition-colors cursor-pointer rounded-full px-2.5 py-1 hover:bg-white/75 whitespace-nowrap"
            title="View Selaqui, Dehradun Advisory Desk"
          >
            <MapPin className="w-3.5 h-3.5 text-[#0A46A3]" />
            <span>Selaqui, Dehradun</span>
          </button>

          <AnimatePresence>
            {locationOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.18 }}
                className="hidden md:block absolute top-12 left-32 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 text-left z-50"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                      Dehradun Advisory Desk
                    </p>
                    <p className="text-sm font-semibold text-[#071636] mt-0.5">
                      Help Express Financial Services
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLocationOpen(false)}
                    className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Chakrata Road, Near Pharma City Chowk, Selaqui, Dehradun, Uttarakhand 248011
                </p>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Mon–Sat · 9:30 AM – 7:00 PM</span>
                  <button
                    type="button"
                    onClick={() => {
                      setLocationOpen(false);
                      onOpenConsult('Dehradun Branch Visit / Callback');
                    }}
                    className="font-semibold text-[#0A46A3] hover:underline cursor-pointer"
                  >
                    Book Visit →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Center Clean Pill Nav */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 rounded-full bg-white/95 border border-slate-200/80 shadow-[0_6px_24px_rgba(7,22,54,0.06)] px-2 py-1.5 relative"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            if (item.hasDropdown) {
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setLoansOpen(true)}
                  onMouseLeave={() => setLoansOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id, item.href)}
                    className={`relative px-4 py-1.5 text-[13.5px] font-medium rounded-full transition-colors flex items-center gap-1 cursor-pointer ${
                      isActive ? 'text-[#071636]' : 'text-slate-600 hover:text-[#0A46A3]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        loansOpen ? 'rotate-180' : ''
                      }`}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="nav-cobalt-underline"
                        className="absolute bottom-0.5 left-4 right-4 h-[2px] rounded-full bg-[#0A46A3]"
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {loansOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[320px]"
                      >
                        <div className="rounded-2xl bg-white border border-slate-200 shadow-xl p-2">
                          {LOAN_CHAPTERS.map((chapter) => (
                            <button
                              key={chapter.id}
                              type="button"
                              onClick={() => {
                                setLoansOpen(false);
                                onSelectLoanProduct(chapter.id);
                              }}
                              className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#EFF6FF] transition-colors flex items-center justify-between group cursor-pointer"
                            >
                              <div>
                                <p className="text-[13.5px] font-semibold text-[#071636] group-hover:text-[#0A46A3]">
                                  {chapter.titleLine1} {chapter.titleLine2}
                                </p>
                                <p className="text-[11.5px] text-slate-500 line-clamp-1">
                                  {chapter.description}
                                </p>
                              </div>
                              <span className="text-[11px] font-semibold text-slate-400 tabular-nums ml-2">
                                {chapter.number}
                              </span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id, item.href);
                }}
                className={`relative px-4 py-1.5 text-[13.5px] font-medium rounded-full transition-colors ${
                  isActive ? 'text-[#071636]' : 'text-slate-600 hover:text-[#0A46A3]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-cobalt-underline"
                    className="absolute bottom-0.5 left-4 right-4 h-[2px] rounded-full bg-[#0A46A3]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Primary CTA + Mobile Quick Call & Hamburger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenConsult('Mobile Header Inquiry')}
            className="sm:hidden inline-flex items-center gap-1.5 rounded-full bg-[#0A46A3] text-white text-[12px] font-semibold px-3.5 py-2 shadow-sm cursor-pointer"
          >
            <Phone className="w-3 h-3" />
            <span>Expert</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenConsult('Talk to an Expert')}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0A46A3] hover:bg-[#07357D] text-white text-[13.5px] font-medium px-5 py-2.5 shadow-[0_10px_24px_rgba(10,70,163,0.25)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group"
          >
            <span>Talk to an Expert</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 border border-slate-200 text-[#071636] cursor-pointer shadow-xs"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200 shadow-lg px-5 py-5 overflow-hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id, item.href);
                  }}
                  className={`text-[15px] font-medium py-2.5 px-3 rounded-xl transition-colors ${
                    activeNav === item.id
                      ? 'bg-[#EFF6FF] text-[#0A46A3] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-3 mt-2 border-t border-slate-100">
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
                  Quick Loan Desks
                </p>
                <div className="grid grid-cols-2 gap-2 px-1">
                  {LOAN_CHAPTERS.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onSelectLoanProduct(ch.id);
                      }}
                      className="text-left px-3 py-2 rounded-xl bg-[#F6F9FE] border border-[#DCE5F2] text-xs font-semibold text-[#071636]"
                    >
                      {ch.titleLine1} {ch.titleLine2}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 px-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-[#0A46A3]" />
                  Selaqui, Dehradun
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsult('Talk to an Expert');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0A46A3] text-white text-xs font-semibold px-4 py-2.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Talk to an Expert
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

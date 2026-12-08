import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LoanCategories } from './components/LoanCategories';
import { FullCalculatorSection } from './components/FullCalculatorSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import {
  ConsultModal,
  HowItWorksModal,
  LegalInfoModal,
  type LegalDocType,
} from './components/InteractiveModals';
import { LOAN_CHAPTERS, type LoanChapter } from './data/loansData';

export function App() {
  // Synchronized financial state: ₹5,00,000 | 12% p.a. | 60 months (5 yrs) -> exact ₹11,122/mo
  const [selectedProductId, setSelectedProductId] = useState<string>('personal-loan');
  const [loanAmount, setLoanAmount] = useState<number>(500_000);
  const [tenureMonths, setTenureMonths] = useState<number>(60);
  const [annualRate, setAnnualRate] = useState<number>(12);

  // Interactive Modals
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultTopic, setConsultTopic] = useState('Expert Loan Consultation');
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const handleOpenConsult = (topic = 'Expert Loan Consultation') => {
    setConsultTopic(topic);
    setConsultOpen(true);
  };

  const applyChapterPreset = (chapter: LoanChapter, scrollToId?: string) => {
    setSelectedProductId(chapter.id);
    setLoanAmount(chapter.defaultAmount);
    setTenureMonths(chapter.defaultTenureYears * 12);
    setAnnualRate(chapter.defaultRate);
    if (scrollToId) {
      const el = document.querySelector(scrollToId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProductById = (productId: string) => {
    const chapter = LOAN_CHAPTERS.find((c) => c.id === productId);
    if (chapter) {
      applyChapterPreset(chapter, '#calculator');
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1528]">
      <Navbar
        onOpenConsult={handleOpenConsult}
        onSelectLoanProduct={handleSelectProductById}
      />

      <main>
        <HeroSection
          selectedProductId={selectedProductId}
          onSelectChapter={(chapter) => applyChapterPreset(chapter)}
          onExploreLoans={() => {
            const el = document.querySelector('#loans');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onWatchHowItWorks={() => setHowItWorksOpen(true)}
          onCheckEligibility={() => handleOpenConsult('11-Bank Offer Comparison')}
        />

        <LoanCategories
          selectedProductId={selectedProductId}
          onSimulateProduct={(chapter) => applyChapterPreset(chapter, '#calculator')}
          onConsultProduct={(chapter) =>
            handleOpenConsult(`${chapter.titleLine1} ${chapter.titleLine2} Inquiry`)
          }
        />

        <FullCalculatorSection
          amount={loanAmount}
          tenureMonths={tenureMonths}
          annualRate={annualRate}
          selectedProductId={selectedProductId}
          onAmountChange={setLoanAmount}
          onTenureChange={setTenureMonths}
          onRateChange={setAnnualRate}
          onSelectProduct={handleSelectProductById}
          onTalkToExpert={() => handleOpenConsult('EMI Plan Consultation')}
        />

        <ProcessSection onOpenConsult={handleOpenConsult} />

        <TestimonialsSection onOpenConsult={handleOpenConsult} />
      </main>

      <Footer
        onSelectLoanProduct={handleSelectProductById}
        onOpenConsult={handleOpenConsult}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      <ConsultModal
        open={consultOpen}
        topic={consultTopic}
        presetAmount={loanAmount}
        presetTenureMonths={tenureMonths}
        onClose={() => setConsultOpen(false)}
      />

      <HowItWorksModal
        open={howItWorksOpen}
        onClose={() => setHowItWorksOpen(false)}
        onStartEligibility={() => handleOpenConsult('3-Step Eligibility Check')}
      />

      <LegalInfoModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default App;

export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
  principalPercentage: number;
  interestPercentage: number;
}

/**
 * Computes exact reducing-balance monthly EMI and aggregate totals.
 */
export function calculateEmi(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number
): EmiResult {
  if (principal <= 0 || tenureMonths <= 0) {
    return {
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayment: 0,
      principalPercentage: 100,
      interestPercentage: 0,
    };
  }

  if (annualRatePercent <= 0) {
    const monthlyEmi = Math.round(principal / tenureMonths);
    return {
      monthlyEmi,
      totalInterest: 0,
      totalPayment: principal,
      principalPercentage: 100,
      interestPercentage: 0,
    };
  }

  const monthlyRate = annualRatePercent / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  const monthlyEmi = Math.round(emi);
  const totalPayment = Math.round(emi * tenureMonths);
  const totalInterest = Math.max(0, totalPayment - principal);
  const principalPercentage =
    totalPayment > 0 ? Math.round((principal / totalPayment) * 100) : 100;

  return {
    monthlyEmi,
    totalInterest,
    totalPayment,
    principalPercentage,
    interestPercentage: 100 - principalPercentage,
  };
}

/**
 * Formats numbers using the Indian numbering system (Lakhs / Crores), e.g. ₹15,00,000.
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

/**
 * Compact Indian currency format (e.g. ₹50K, ₹15L, ₹1.2Cr).
 */
export function formatCompactINR(amount: number): string {
  if (amount >= 10_000_000) {
    const cr = amount / 10_000_000;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(1)}Cr`;
  }
  if (amount >= 100_000) {
    const l = amount / 100_000;
    return `₹${Number.isInteger(l) ? l : l.toFixed(1)}L`;
  }
  if (amount >= 1_000) {
    const k = amount / 1_000;
    return `₹${Number.isInteger(k) ? k : k.toFixed(0)}K`;
  }
  return `₹${amount}`;
}


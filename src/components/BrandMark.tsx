import React from 'react';

interface BrandMarkProps {
  className?: string;
  size?: number;
  variant?: 'cobalt' | 'light';
}

/**
 * Geometric Cobalt Rupee (₹) emblem faithful to the Help ₹ Express brand mark.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  size = 24,
  variant = 'cobalt',
}) => {
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#0A46A3';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 6.5H25M7 12.2H25M12.2 6.5C16.6 6.5 19.6 9.1 19.6 12.2C19.6 15.8 16.3 18.2 11.4 18.2H8L19.8 26.5"
        stroke={strokeColor}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

interface BrandLockupProps {
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'cobalt' | 'light';
}

/**
 * Full "Help ₹ Express" / "— YOUR LOAN DESTINATION —" editorial brand lockup.
 */
export const BrandLockup: React.FC<BrandLockupProps> = ({
  showTagline = false,
  size = 'md',
  tone = 'cobalt',
}) => {
  const textColor = tone === 'light' ? 'text-white' : 'text-[#0A46A3]';
  const ruleColor = tone === 'light' ? 'bg-white/50' : 'bg-[#0A46A3]/60';
  const subColor = tone === 'light' ? 'text-blue-100/85' : 'text-[#0A46A3]';

  const sizeStyles = {
    sm: { word: 'text-[17px]', rupee: 17, sub: 'text-[7.5px]' },
    md: { word: 'text-[20px] sm:text-[22px]', rupee: 20, sub: 'text-[8px]' },
    lg: { word: 'text-[26px] sm:text-[30px]', rupee: 26, sub: 'text-[9.5px]' },
  }[size];

  return (
    <div className="inline-flex flex-col items-center select-none">
      <div className={`inline-flex items-center gap-1 font-serif font-bold tracking-tight leading-none ${textColor} ${sizeStyles.word}`}>
        <span>Help</span>
        <BrandMark size={sizeStyles.rupee} variant={tone === 'light' ? 'light' : 'cobalt'} className="mx-0.5" />
        <span>Express</span>
      </div>

      {showTagline && (
        <div className="mt-1.5 w-full flex items-center gap-1.5">
          <span className={`h-[1.5px] flex-1 ${ruleColor}`} />
          <span className={`font-sans font-semibold uppercase tracking-[0.2em] whitespace-nowrap ${subColor} ${sizeStyles.sub}`}>
            Your Loan Destination
          </span>
          <span className={`h-[1.5px] flex-1 ${ruleColor}`} />
        </div>
      )}
    </div>
  );
};

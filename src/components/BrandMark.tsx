import React from 'react';

interface BrandMarkProps {
  className?: string;
  size?: number;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = '', size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Deep emerald upper facet */}
    <path d="M5 18.5L23.5 5L30.5 10.2L12 23.7L5 18.5Z" fill="#0B3D2C" />
    {/* Warm gold lower facet */}
    <path d="M5.5 25.8L24 12.3L31 17.5L12.5 31L5.5 25.8Z" fill="#D4A12A" />
  </svg>
);

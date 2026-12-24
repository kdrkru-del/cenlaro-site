import React from 'react';
import type { Market } from '@/data/markets';

/** Inline SVG flags: emoji flags are not rendered on Windows (they show as "VN" / "RU" letters). */
export const Flag: React.FC<{ market: Market; className?: string }> = ({ market, className = 'w-5 h-3.5' }) => {
  if (market === 'vn') {
    return (
      <svg viewBox="0 0 30 20" className={`${className} flex-none rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.15)]`} aria-hidden="true">
        <rect width="30" height="20" fill="#DA251D" />
        <path fill="#FF0" d="M15 4l1.76 5.4h5.68l-4.6 3.34 1.76 5.42L15 14.8l-4.6 3.36 1.76-5.42-4.6-3.34h5.68z" />
      </svg>
    );
  }
  if (market === 'cis') {
    return (
      <svg viewBox="0 0 30 20" className={`${className} flex-none rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.15)]`} aria-hidden="true">
        <rect width="30" height="20" fill="#fff" />
        <rect y="6.67" width="30" height="6.67" fill="#0039A6" />
        <rect y="13.33" width="30" height="6.67" fill="#D52B1E" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 flex-none" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
    </svg>
  );
};

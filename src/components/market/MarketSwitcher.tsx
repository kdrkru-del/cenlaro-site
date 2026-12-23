'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ChevronDown } from 'lucide-react';
import { MARKETS, Market, getActiveMarket, setActiveMarket } from '@/data/markets';

const subscribe = (cb: () => void) => {
  window.addEventListener('cenlaro:market', cb);
  return () => window.removeEventListener('cenlaro:market', cb);
};

/** Active market from <html data-market>; null during server render. */
export function useActiveMarket(): Market | null {
  return useSyncExternalStore(subscribe, getActiveMarket, () => null);
}
import type { Dictionary } from '@/dictionaries/types';
import { Flag } from './Flag';

interface MarketSwitcherProps {
  dict: Dictionary['market'];
  /** Where the menu opens relative to the button */
  align?: 'left' | 'right';
  /** Tailwind classes for the market name next to the flag (lets the desktop header hide it when tight) */
  labelClassName?: string;
}

/**
 * Pill "🇻🇳 Vietnam ▾" with a menu of markets.
 * The current label is rendered for every market and toggled by CSS (html[data-market]),
 * so server HTML and hydration always match and there is no flash.
 */
export const MarketSwitcher: React.FC<MarketSwitcherProps> = ({ dict, align = 'right', labelClassName = '' }) => {
  const [open, setOpen] = useState(false);
  const active = useActiveMarket();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (m: Market) => {
    setActiveMarket(m);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={dict.menuTitle}
        className="flex items-center gap-2 border border-[#C7A05A]/45 hover:border-[#C7A05A] bg-[#180F0B] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#F4EFE7] transition-colors"
      >
        {MARKETS.map((m) => (
          <span key={m} data-m={m} className="flex items-center gap-2 text-[#C7A05A]">
            <Flag market={m} />
            <span className={`text-[#F4EFE7] ${labelClassName}`}>{dict.options[m].short}</span>
          </span>
        ))}
        <ChevronDown className={`w-3.5 h-3.5 text-[#C7A05A] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute top-[calc(100%+8px)] ${align === 'right' ? 'right-0' : 'left-0'} z-[60] w-[290px] max-w-[calc(100vw-24px)] bg-[#FBF8F2] text-[#3A2418] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] p-2`}
        >
          <div className="px-2.5 pt-2 pb-1.5 text-[10px] uppercase tracking-[0.16em] text-stone-500 font-semibold">
            {dict.menuTitle}
          </div>
          {MARKETS.map((m) => (
            <button
              key={m}
              type="button"
              role="menuitemradio"
              aria-checked={active === m}
              onClick={() => choose(m)}
              className={`w-full flex items-start gap-3 text-left p-2.5 transition-colors hover:bg-[#F4EFE7] ${
                active === m ? 'bg-[#F4EFE7] shadow-[inset_3px_0_0_#C7A05A]' : ''
              }`}
            >
              <span className="mt-0.5 text-[#98733C]">
                <Flag market={m} className="w-6 h-[17px]" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-[#20150F]">{dict.options[m].name}</span>
                <span className="block text-xs text-stone-500 leading-snug">{dict.options[m].hint}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

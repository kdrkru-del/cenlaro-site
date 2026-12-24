'use client';

import React, { useSyncExternalStore } from 'react';
import { Check } from 'lucide-react';
import { Market, getActiveMarket, setActiveMarket } from '@/data/markets';
import type { Dictionary } from '@/dictionaries/types';
import { Flag } from './Flag';

const subscribe = (cb: () => void) => {
  window.addEventListener('cenlaro:market', cb);
  return () => window.removeEventListener('cenlaro:market', cb);
};

/** Active market from <html data-market>; null during server render. */
export function useActiveMarket(): Market | null {
  return useSyncExternalStore(subscribe, getActiveMarket, () => null);
}

interface MarketPickerProps {
  dict: Dictionary['market'];
  /** Key terms shown on each card, in display order */
  cards: { market: Market; facts: { value: string; label: string }[] }[];
}

/** Homepage block "Where we deliver": terms of every destination side by side; choosing one adapts the page. */
export const MarketPicker: React.FC<MarketPickerProps> = ({ dict, cards }) => {
  const active = useActiveMarket();

  return (
    <div role="group" aria-label={dict.menuTitle} className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {cards.map(({ market, facts }) => {
        const selected = active === market;
        return (
          <button
            key={market}
            type="button"
            aria-pressed={selected}
            onClick={() => setActiveMarket(market)}
            className={`flex flex-col text-left p-6 sm:p-7 border-2 bg-white cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#98733C] ${
              selected ? 'border-[#C7A05A] shadow-lg' : 'border-[#3A2418]/10 hover:border-[#C7A05A]/60 hover:shadow-md'
            }`}
          >
            <span className="flex items-center gap-3 mb-5 text-[#98733C]">
              <Flag market={market} className="w-9 h-6" />
              <span className="font-serif text-2xl text-[#20150F]">{dict.options[market].name}</span>
            </span>
            <span className="block flex-1 space-y-3 mb-6">
              {facts.map((f) => (
                <span key={f.value} className="block border-l-2 border-[#C7A05A]/50 pl-3">
                  <span className="block text-sm font-semibold text-[#20150F]">{f.value}</span>
                  <span className="block text-xs text-stone-500 leading-snug">{f.label}</span>
                </span>
              ))}
            </span>
            <span
              className={`inline-flex items-center justify-center gap-2 min-h-11 px-4 text-xs font-semibold transition-colors ${
                selected ? 'bg-[#20150F] text-[#F4EFE7]' : 'border border-[#3A2418]/25 text-[#3A2418]'
              }`}
            >
              {selected && <Check className="w-4 h-4 text-[#C7A05A]" aria-hidden="true" />}
              {selected ? dict.selected : dict.choose}
            </span>
          </button>
        );
      })}
    </div>
  );
};

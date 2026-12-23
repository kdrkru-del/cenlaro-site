'use client';

import React from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';
import { Dictionary, Locale } from '@/dictionaries/types';
import { getContactLinks } from '@/components/market/ContactLinks';

interface MobileStickyCtaProps {
  lang?: Locale;
  dict?: Dictionary['nav'];
  contactDict?: Dictionary['contact'];
}

/**
 * Bottom bar on phones: the messengers of the active market (Zalo / phone for Vietnam,
 * WhatsApp / Telegram for CIS, WhatsApp / e-mail for export) + the quote button.
 */
export const MobileStickyCta: React.FC<MobileStickyCtaProps> = ({ lang = 'ru', dict, contactDict }) => {
  const buttonText = dict?.mobileQuote || (lang === 'ru' ? 'Запросить расчет' : lang === 'vi' ? 'Báo giá' : 'Request Price');
  const links = contactDict ? getContactLinks(contactDict, 'w-4 h-4') : [];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 xl:hidden bg-[#20150F]/95 backdrop-blur-md border-t border-[#C7A05A]/30 flex items-stretch shadow-2xl">
      {links.map((l) => (
        <a
          key={l.key}
          data-m={l.markets}
          href={l.href}
          className="flex-1 flex items-center justify-center gap-1.5 px-2 py-3.5 text-xs font-semibold text-[#F4EFE7] border-r border-[#C7A05A]/20"
          {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <span className="text-[#C7A05A]">{l.icon}</span>
          {l.short}
        </a>
      ))}
      <Link
        href={`/${lang}#quote-section`}
        className="flex-[1.4] inline-flex items-center justify-center gap-2 px-3 py-3.5 bg-[#C7A05A] hover:bg-[#98733C] text-[#20150F] text-[10px] tracking-widest uppercase font-bold transition-all active:scale-95"
      >
        <FileText className="w-3.5 h-3.5" />
        {buttonText}
      </Link>
    </div>
  );
};

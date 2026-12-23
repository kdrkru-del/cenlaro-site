import React from 'react';
import { Mail, Phone, Send, MessageCircle } from 'lucide-react';
import { CONTACTS, telHref, telegramHref, whatsappHref, zaloHref } from '@/data/markets';
import type { Dictionary } from '@/dictionaries/types';

export type ContactLink = {
  key: string;
  /** data-m value: which markets show this link */
  markets: string;
  href: string;
  label: string;
  short: string;
  icon: React.ReactNode;
  external: boolean;
};

const ZaloIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2.5C6.2 2.5 1.5 6.4 1.5 11.2c0 2.6 1.4 5 3.6 6.6-.2 1.3-.9 2.6-1.9 3.4 1.9.1 3.8-.6 5.1-1.6 1.2.3 2.4.5 3.7.5 5.8 0 10.5-3.9 10.5-8.9S17.8 2.5 12 2.5zM7.5 8h9v1.8l-6.2 5.4h6.2V17h-9v-1.8l6.2-5.4H7.5z"
    />
  </svg>
);

/**
 * Contact channels per market, built from CONTACTS in src/data/markets.ts.
 * Vietnam: Zalo (if configured) or phone. CIS: WhatsApp + Telegram (if configured). INTL: WhatsApp + e-mail.
 */
export function getContactLinks(dict: Dictionary['contact'], iconClass = 'w-4 h-4'): ContactLink[] {
  const links: ContactLink[] = [];
  if (CONTACTS.zalo) {
    links.push({ key: 'zalo', markets: 'vn', href: zaloHref(CONTACTS.zalo), label: dict.writeZalo, short: dict.zalo, icon: <ZaloIcon className={iconClass} />, external: true });
  }
  links.push({ key: 'tel-vn', markets: 'vn', href: telHref(CONTACTS.phoneIntl), label: dict.callUs, short: dict.call, icon: <Phone className={iconClass} />, external: false });
  links.push({ key: 'wa-cis', markets: 'cis', href: whatsappHref(CONTACTS.whatsappCis), label: dict.writeWhatsapp, short: dict.whatsapp, icon: <MessageCircle className={iconClass} />, external: true });
  if (CONTACTS.telegram) {
    links.push({ key: 'tg', markets: 'cis', href: telegramHref(CONTACTS.telegram), label: dict.writeTelegram, short: dict.telegram, icon: <Send className={iconClass} />, external: true });
  } else {
    links.push({ key: 'tel-cis', markets: 'cis', href: telHref(CONTACTS.phoneCis), label: dict.callUs, short: dict.call, icon: <Phone className={iconClass} />, external: false });
  }
  links.push({ key: 'wa-intl', markets: 'intl', href: whatsappHref(CONTACTS.whatsappIntl), label: dict.writeWhatsapp, short: dict.whatsapp, icon: <MessageCircle className={iconClass} />, external: true });
  links.push({ key: 'mail', markets: 'intl', href: `mailto:${CONTACTS.email}`, label: CONTACTS.email, short: dict.email, icon: <Mail className={iconClass} />, external: false });
  return links;
}

/** Bordered contact buttons (used next to forms and in the hero). */
export const ContactLinks: React.FC<{ dict: Dictionary['contact']; className?: string; itemClassName?: string }> = ({
  dict,
  className = 'flex flex-col gap-3',
  itemClassName = 'flex items-center gap-3 px-4 py-3 border border-[#C7A05A]/40 hover:bg-[#C7A05A]/10 text-sm font-semibold text-[#F4EFE7] transition-colors',
}) => (
  <div className={className}>
    {getContactLinks(dict).map((l) => (
      <a
        key={l.key}
        data-m={l.markets}
        href={l.href}
        className={itemClassName}
        {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <span className="text-[#C7A05A]">{l.icon}</span>
        {l.label}
      </a>
    ))}
  </div>
);

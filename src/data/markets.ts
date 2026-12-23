/**
 * Market (where we deliver) is independent from the UI language.
 *   vn   — Vietnam: prices in VND, local delivery, VAT invoice, Zalo
 *   cis  — Russia & CIS: USD, air samples / sea freight, import documents
 *   intl — rest of the world: FOB / CIF, containers, export documents
 *
 * BUSINESS DATA BELOW IS FILLED IN BY THE OWNER.
 * Anything left `null` is simply not shown on the site (no fake numbers ever reach production).
 */
import type { Locale } from '@/dictionaries/types';

export type Market = 'vn' | 'cis' | 'intl';
export const MARKETS: Market[] = ['vn', 'cis', 'intl'];

/** Default market when the visitor has not chosen one and the browser time zone tells nothing. */
export const DEFAULT_MARKET_BY_LANG: Record<Locale, Market> = { vi: 'vn', ru: 'cis', en: 'intl' };

export const MARKET_STORAGE_KEY = 'cenlaro-market';

/** IANA time zones that identify a market without any server-side geo lookup (works on static hosting too). */
export const VN_TIME_ZONES = ['Asia/Ho_Chi_Minh', 'Asia/Saigon'];
export const CIS_TIME_ZONES = [
  'Europe/Moscow', 'Europe/Kaliningrad', 'Europe/Samara', 'Europe/Volgograd', 'Europe/Saratov', 'Europe/Ulyanovsk',
  'Europe/Astrakhan', 'Europe/Kirov', 'Europe/Simferopol', 'Asia/Yekaterinburg', 'Asia/Omsk', 'Asia/Novosibirsk',
  'Asia/Barnaul', 'Asia/Tomsk', 'Asia/Novokuznetsk', 'Asia/Krasnoyarsk', 'Asia/Irkutsk', 'Asia/Chita', 'Asia/Yakutsk',
  'Asia/Khandyga', 'Asia/Vladivostok', 'Asia/Ust-Nera', 'Asia/Magadan', 'Asia/Sakhalin', 'Asia/Srednekolymsk',
  'Asia/Kamchatka', 'Asia/Anadyr', 'Europe/Minsk', 'Asia/Almaty', 'Asia/Qostanay', 'Asia/Aqtobe', 'Asia/Aqtau',
  'Asia/Atyrau', 'Asia/Oral', 'Asia/Qyzylorda', 'Asia/Tashkent', 'Asia/Samarkand', 'Asia/Bishkek', 'Asia/Dushanbe',
  'Asia/Yerevan', 'Asia/Baku', 'Europe/Chisinau', 'Asia/Ashgabat',
];

/**
 * Inline script for <head>: sets <html data-market> before the first paint (no flash, no hydration mismatch).
 * Order: `#vn|#cis|#intl` in the URL → saved choice → browser time zone / Vietnamese browser language
 * → default for the page language. (Windows in Vietnam often reports Asia/Bangkok, shared with Thailand,
 * so that zone alone is not treated as Vietnam.)
 */
export const MARKET_BOOT_SCRIPT = `(function(){try{
var d=document.documentElement,K=${JSON.stringify(MARKET_STORAGE_KEY)},ok={vn:1,cis:1,intl:1},m=null;
var h=(location.hash||'').slice(1);if(ok[h]){m=h;try{localStorage.setItem(K,h)}catch(e){}}
if(!m){try{var s=localStorage.getItem(K);if(ok[s])m=s}catch(e){}}
if(!m){var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
var bl=((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();
if(${JSON.stringify(VN_TIME_ZONES)}.indexOf(tz)>-1||bl.indexOf('vi')===0)m='vn';else if(${JSON.stringify(CIS_TIME_ZONES)}.indexOf(tz)>-1)m='cis';}
if(!m){var l=(location.pathname.match(/\\/(ru|en|vi)(\\/|$)/)||[])[1];m=${JSON.stringify(DEFAULT_MARKET_BY_LANG)}[l]||'cis';}
d.setAttribute('data-market',m);
}catch(e){}})();`;

/** Reads the active market in the browser (set by MARKET_BOOT_SCRIPT or the switcher). */
export function getActiveMarket(): Market {
  if (typeof document === 'undefined') return 'cis';
  const m = document.documentElement.getAttribute('data-market');
  return m === 'vn' || m === 'cis' || m === 'intl' ? m : 'cis';
}

export function setActiveMarket(m: Market) {
  document.documentElement.setAttribute('data-market', m);
  try { localStorage.setItem(MARKET_STORAGE_KEY, m); } catch { /* private mode */ }
  window.dispatchEvent(new CustomEvent('cenlaro:market', { detail: m }));
}

// ---------------------------------------------------------------------------
// Contacts. Phone numbers are the ones already published in the site footer.
// ---------------------------------------------------------------------------
export const CONTACTS = {
  email: 'export@cenlaro.com',
  /** CIS desk (Russian-speaking) */
  phoneCis: '+84794689910',
  /** International / Vietnam desk */
  phoneIntl: '+84779199274',
  /** WhatsApp numbers (digits only, international format) */
  whatsappCis: '84794689910',
  whatsappIntl: '84779199274',
  /** TODO(owner): Telegram username without @, e.g. 'cenlaro_export'. null = button hidden. */
  telegram: null as string | null,
  /** TODO(owner): Zalo phone in international digits, e.g. '84779199274'. null = Vietnam shows a call button instead. */
  zalo: null as string | null,
};

export const telHref = (digits: string) => `tel:${digits}`;
export const whatsappHref = (digits: string) => `https://wa.me/${digits}`;
export const telegramHref = (user: string) => `https://t.me/${user}`;
export const zaloHref = (digits: string) => `https://zalo.me/${digits.replace(/^84/, '0')}`;

// ---------------------------------------------------------------------------
// Prices "from". TODO(owner): fill in real numbers. null = row shows "price on request".
// VN: VND per kg incl. VAT. CIS / INTL: USD per kg, FOB Ho Chi Minh City.
// ---------------------------------------------------------------------------
export type PriceRow = { slug: string; image: string; vn: number | null; usd: number | null };

export const PRICE_ROWS: PriceRow[] = [
  { slug: 'robusta-screen-18', image: '/images/products/robusta-honey.jpg', vn: null, usd: null },
  { slug: 'arabica-premium', image: '/images/products/arabica-premium.jpg', vn: null, usd: null },
  { slug: 'blend-70-30', image: '/images/products/roasted-arabica-premium.jpg', vn: null, usd: null },
  { slug: 'ground-blend-80-20', image: '/images/products/roasted-robusta.jpg', vn: null, usd: null },
];

/** Lowest "from" price among the rows, used in the hero facts. */
export function lowestPrice(market: 'vn' | 'usd'): number | null {
  const vals = PRICE_ROWS.map((r) => r[market]).filter((v): v is number => typeof v === 'number');
  return vals.length ? Math.min(...vals) : null;
}

export function formatPrice(value: number, market: 'vn' | 'usd', lang: Locale): string {
  const locale = lang === 'ru' ? 'ru-RU' : lang === 'vi' ? 'vi-VN' : 'en-US';
  return market === 'vn'
    ? `${new Intl.NumberFormat(locale).format(value)} ₫`
    : `$${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value)}`;
}

/** TODO(owner): price of the 5×100 g sample kit in USD (CIS / INTL). null = price line hidden. */
export const SAMPLE_KIT_USD: number | null = null;

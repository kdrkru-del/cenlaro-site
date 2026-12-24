import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Coffee, Flame, Tag } from 'lucide-react';
import { CenlaroLogo } from '@/components/ui/CenlaroLogo';
import { getContactLinks } from '@/components/market/ContactLinks';
import { MarketPicker } from '@/components/market/MarketPicker';
import { getAssetUrl } from '@/lib/basePath';
import { MARKETS, PRICE_ROWS, SAMPLE_KIT_USD, formatPrice, lowestPrice } from '@/data/markets';
import type { Dictionary, LandingDictionary, Locale } from '@/dictionaries/types';

/*
 * Homepage sections. Every market variant (vn / cis / intl) is rendered on the server and marked
 * with data-m; CSS in globals.css shows only the active market, so the page stays static-exportable.
 */

const Eyebrow: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <span className={`text-[10px] uppercase tracking-[0.28em] font-semibold block mb-3 ${light ? 'text-[#E2BA6C]' : 'text-[#98733C]'}`}>
    {children}
  </span>
);

// ---------------------------------------------------------------------------
// 1. Hero
// ---------------------------------------------------------------------------
export const LandingHero: React.FC<{ t: LandingDictionary['hero']; contact: Dictionary['contact'] }> = ({ t, contact }) => {
  const contacts = getContactLinks(contact, 'w-4 h-4');

  return (
    <section className="relative min-h-[88vh] flex flex-col justify-between text-[#F4EFE7] px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getAssetUrl('/images/hero-coffee-bg.jpg')}
          alt="CENLARO Selected Origins Vietnamese Coffee Plantation"
          className="w-full h-full object-cover object-center scale-[1.02] transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#20150F] via-[#20150F]/30 to-[#20150F]/75 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(32,21,15,0.8)_100%)] pointer-events-none" />
      </div>

      <div className="pt-6 relative z-10" />

      <div className="max-w-5xl mx-auto w-full text-center relative z-10 py-10">
        <div className="mb-7 flex justify-center drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          <CenlaroLogo theme="dark" variant="stacked" />
        </div>

        {MARKETS.map((m) => {
          const h = t[m];
          return (
            <div key={m} data-m={m}>
              <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#E2BA6C] font-semibold mb-5 drop-shadow">
                {h.eyebrow}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-tight leading-[1.08] mb-6 drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)]">
                {h.titleBefore}{' '}
                <span className="italic font-normal text-[#E2BA6C]">{h.titleAccent}</span>{' '}
                {h.titleAfter}
              </h1>
              <p className="text-base sm:text-lg text-stone-100 font-light max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                {h.sub}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
                <Link
                  href="#samples"
                  className="w-full sm:w-auto px-9 py-4 bg-[#C7A05A] hover:bg-[#B38B42] text-[#20150F] text-xs uppercase tracking-[0.24em] font-semibold transition-all shadow-[0_8px_25px_rgba(199,160,90,0.35)] hover:-translate-y-0.5"
                >
                  {h.primaryCta}
                </Link>
                <Link
                  href="#quote-section"
                  className="w-full sm:w-auto px-9 py-4 bg-[#20150F]/70 hover:bg-[#20150F]/90 backdrop-blur-md border border-[#C7A05A]/60 hover:border-[#C7A05A] text-[#F4EFE7] text-xs uppercase tracking-[0.24em] font-medium transition-all hover:-translate-y-0.5"
                >
                  {h.secondaryCta} →
                </Link>
              </div>
              {/* Direct messenger link for the market (Zalo / phone in Vietnam, WhatsApp elsewhere) */}
              <div className="mt-5 flex justify-center">
                {contacts
                  .filter((c) => c.markets === m)
                  .slice(0, 1)
                  .map((c) => (
                    <a
                      key={c.key}
                      href={c.href}
                      className="inline-flex items-center gap-2 text-xs text-stone-200 hover:text-[#E2BA6C] transition-colors"
                      {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <span className="text-[#E2BA6C]">{c.icon}</span>
                      {c.label}
                    </a>
                  ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pb-6 relative z-10" />
    </section>
  );
};

// ---------------------------------------------------------------------------
// 2. Where we deliver: terms per destination, the choice adapts the rest of the page
// ---------------------------------------------------------------------------
export const LandingMarkets: React.FC<{ t: Dictionary['market']; hero: LandingDictionary['hero']; lang: Locale }> = ({ t, hero, lang }) => (
  <section id="delivery" className="bg-[#F4EFE7] py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
    <div className="max-w-[76rem] mx-auto">
      <div className="max-w-3xl mb-9">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#20150F] font-normal tracking-tight mb-4">{t.menuTitle}</h2>
        <p className="text-sm sm:text-base text-stone-600 font-light leading-relaxed">{t.lead}</p>
      </div>
      <MarketPicker
        dict={t}
        cards={MARKETS.map((market) => {
          const h = hero[market];
          const currency = market === 'vn' ? 'vn' : 'usd';
          const price = lowestPrice(currency);
          const first = price !== null ? [{ value: `${h.pricePrefix} ${formatPrice(price, currency, lang)} ${h.priceSuffix}`, label: h.priceLabel }] : h.facts.slice(0, 1);
          return { market, facts: [...first, ...h.facts.slice(1)] };
        })}
      />
    </div>
  </section>
);

// ---------------------------------------------------------------------------
// 3. Who we work with
// ---------------------------------------------------------------------------
const SEGMENT_ICONS = { cafe: Coffee, roaster: Flame, oem: Tag } as const;

export const LandingSegments: React.FC<{ t: LandingDictionary['segments']; lang: Locale }> = ({ t, lang }) => (
  <section id="who" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
    <div className="max-w-3xl mb-12">
      <Eyebrow>{t.eyebrow}</Eyebrow>
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#20150F] font-normal tracking-tight mb-4">{t.title}</h2>
      <p className="text-sm sm:text-base text-stone-600 font-light leading-relaxed">{t.lead}</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {t.items.map((item) => {
        const Icon = SEGMENT_ICONS[item.icon];
        return (
          <Link
            key={item.title}
            href={`/${lang}${item.href}`}
            className="group bg-white border border-[#3A2418]/10 p-8 shadow-sm hover:border-[#C7A05A] hover:-translate-y-1 hover:shadow-lg transition-all flex flex-col"
          >
            <span className="w-11 h-11 rounded-full bg-[#F4EFE7] grid place-items-center mb-5 text-[#98733C]">
              <Icon className="w-5 h-5" />
            </span>
            <h3 className="font-serif text-2xl text-[#20150F] mb-3 group-hover:text-[#98733C] transition-colors">{item.title}</h3>
            <p className="text-sm text-stone-600 font-light leading-relaxed mb-5 flex-1">{item.desc}</p>
            {MARKETS.map((m) => (
              <span key={m} data-m={m} className="text-xs font-semibold text-[#65402B] mb-4">
                {item.meta[m]}
              </span>
            ))}
            <span className="text-xs font-semibold uppercase tracking-widest text-[#20150F] group-hover:text-[#C7A05A] flex items-center gap-1">
              {item.link} →
            </span>
          </Link>
        );
      })}
    </div>
  </section>
);

// ---------------------------------------------------------------------------
// 3. Samples (export) / free café trial (Vietnam)
// ---------------------------------------------------------------------------
const KIT_IMAGES = [
  '/images/products/arabica-premium.jpg',
  '/images/products/robusta-honey.jpg',
  '/images/products/roasted-arabica-premium.jpg',
  '/images/products/roasted-robusta.jpg',
  '/images/products/roasted-robusta-honey.jpg',
];

export const LandingOffer: React.FC<{ t: LandingDictionary['offer']; lang: Locale }> = ({ t, lang }) => (
  <section id="samples" className="bg-[#20150F] text-[#F4EFE7] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-y border-[#3A2418]">
    <div className="max-w-[76rem] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        {MARKETS.map((m) => {
          const o = t[m];
          const highlight = o.highlight || (SAMPLE_KIT_USD !== null ? formatPrice(SAMPLE_KIT_USD, 'usd', lang) : '');
          return (
            <div key={m} data-m={m}>
              <Eyebrow light>{o.eyebrow}</Eyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-5 leading-tight">{o.title}</h2>
              <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed mb-6">{o.desc}</p>
              <ul className="mb-8 divide-y divide-white/10">
                {o.bullets.map((b) => (
                  <li key={b} className="py-2.5 flex items-start gap-3 text-sm text-stone-200">
                    <Check className="w-4 h-4 text-[#C7A05A] flex-shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
              {highlight && (
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-6">
                  <span className="font-serif text-4xl text-[#E2BA6C] whitespace-nowrap">{highlight}</span>
                  <span className="text-sm text-stone-400">{o.highlightNote}</span>
                </div>
              )}
              <Link
                href="#quote-section"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C7A05A] hover:bg-[#98733C] text-[#20150F] text-xs uppercase tracking-widest font-semibold transition-all"
              >
                {o.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-5 gap-2.5" aria-hidden="true">
        {t.kit.map((label, i) => (
          <div
            key={label}
            className={`relative aspect-[3/4] overflow-hidden border border-[#C7A05A]/25 bg-[#3A2418] ${i % 2 === 0 ? 'translate-y-4' : ''}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getAssetUrl(KIT_IMAGES[i % KIT_IMAGES.length])} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 px-1.5 pt-6 pb-2 text-[10px] sm:text-[11px] font-semibold text-center text-[#F4EFE7] bg-gradient-to-t from-[#20150F]/95 to-transparent leading-tight">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ---------------------------------------------------------------------------
// 4. Open prices (numbers come from src/data/markets.ts; null = "price on request")
// ---------------------------------------------------------------------------
export const LandingPrices: React.FC<{ t: LandingDictionary['prices']; lang: Locale }> = ({ t, lang }) => {
  // "Open prices" with nothing but "price on request" would contradict itself: show the block only once prices exist
  if (PRICE_ROWS.every((r) => r.vn === null && r.usd === null)) return null;
  return (
  <section id="prices" className="bg-[#F4EFE7] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
    <div className="max-w-[76rem] mx-auto">
      <div className="max-w-3xl mb-10">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#20150F] font-normal tracking-tight mb-4">{t.title}</h2>
        {MARKETS.map((m) => (
          <p key={m} data-m={m} className="text-sm sm:text-base text-stone-600 font-light leading-relaxed">
            {t.lead[m]}
          </p>
        ))}
      </div>
      <div className="bg-white border border-[#3A2418]/10 divide-y divide-[#3A2418]/8">
        {PRICE_ROWS.map((row) => {
          const label = t.rows[row.slug];
          const isGreen = row.slug === 'robusta-screen-18' || row.slug === 'arabica-premium';
          const href = `/${lang}/${isGreen ? 'green-coffee' : 'coffee'}/${row.slug}`;
          return (
            <div key={row.slug} className="grid grid-cols-[56px_1fr] sm:grid-cols-[64px_1fr_auto_auto] gap-x-5 gap-y-3 items-center p-4 sm:px-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={getAssetUrl(row.image)} alt="" className="w-14 h-14 sm:w-16 sm:h-16 object-cover" />
              <Link href={href} className="group">
                <span className="block font-semibold text-[#20150F] group-hover:text-[#98733C] transition-colors">{label?.name}</span>
                <span className="block text-xs text-stone-500 mt-0.5">{label?.meta}</span>
              </Link>
              <div className="col-start-2 sm:col-start-auto sm:text-right">
                <span data-m="vn" className="font-serif text-xl text-[#20150F]">
                  {row.vn !== null ? `${t.from} ${formatPrice(row.vn, 'vn', lang)}` : <span className="text-sm font-sans text-stone-500">{t.onRequest}</span>}
                </span>
                <span data-m="cis intl" className="font-serif text-xl text-[#20150F]">
                  {row.usd !== null ? `${t.from} ${formatPrice(row.usd, 'usd', lang)}` : <span className="text-sm font-sans text-stone-500">{t.onRequest}</span>}
                </span>
                {(row.vn !== null || row.usd !== null) && <span className="block text-[11px] text-stone-500">{t.perKg}</span>}
              </div>
              <Link
                href={`${href}#quote-section`}
                className="col-span-2 sm:col-span-1 text-center px-5 py-2.5 bg-[#20150F] hover:bg-[#3A2418] text-[#F4EFE7] text-[11px] uppercase tracking-widest font-semibold transition-all"
              >
                {t.quoteBtn}
              </Link>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-stone-500">
        {t.note}{' '}
        <Link href="#quote-section" className="font-semibold text-[#98733C] hover:text-[#20150F]">
          {t.noteLink} →
        </Link>
      </p>
    </div>
  </section>
  );
};

// ---------------------------------------------------------------------------
// 5. Geography map
// ---------------------------------------------------------------------------
const VN_OUTLINE =
  'M382.6 46.4 L419 36.8 L465.8 24.8 L502.2 36.8 L536 65.6 L499.6 94.4 L478.8 128 L473.6 147.2 L497 168.8 L515.2 188 L543.8 202.4 L559.4 224 L567.2 260 L572.4 296 L564.6 315.2 L536 327.2 L504.8 334.4 L502.2 353.6 L465.8 377.6 L452.8 372.8 L455.4 344 L445 334.4 L460.6 322.4 L489.2 310.4 L510 298.4 L525.6 279.2 L523 236 L510 212 L489.2 190.4 L463.2 156.8 L442.4 140 L432 120.8 L452.8 106.4 L434.6 84.8 L411.2 84.8 L395.6 65.6 Z';

const City: React.FC<{ x: number; y: number; r?: number; label?: string; lx?: number; ly?: number }> = ({ x, y, r = 4, label, lx, ly }) => (
  <g>
    <circle className="pulse" cx={x} cy={y} r={r} />
    <circle cx={x} cy={y} r={r} fill="#C7A05A" />
    {label && (
      <text x={lx} y={ly} fill="#e5d9c6" fontSize="12" fontWeight="500" fontFamily="var(--font-sans), sans-serif">
        {label}
      </text>
    )}
  </g>
);

const Dest: React.FC<{ x: number; y: number; label: string; lx: number; ly: number }> = ({ x, y, label, lx, ly }) => (
  <g>
    <circle cx={x} cy={y} r="5" fill="none" stroke="#C7A05A" strokeWidth="1.5" />
    <text x={lx} y={ly} fill="#e5d9c6" fontSize="12" fontWeight="500" fontFamily="var(--font-sans), sans-serif">
      {label}
    </text>
  </g>
);

export const LandingGeo: React.FC<{ t: LandingDictionary['geo'] }> = ({ t }) => (
  <section id="map" className="bg-[#20150F] text-[#F4EFE7] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
    <div className="max-w-[76rem] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 items-center">
      <div>
        <Eyebrow light>{t.eyebrow}</Eyebrow>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-5 leading-tight">{t.title}</h2>
        {MARKETS.map((m) => (
          <p key={m} data-m={m} className="text-sm sm:text-base text-stone-300 font-light leading-relaxed">
            {t.lead[m]}
          </p>
        ))}
        <p className="font-serif italic text-xl text-[#E2BA6C] my-7 pl-4 border-l-2 border-[#C7A05A]">{t.slogan}</p>
        <div className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C7A05A] font-semibold mb-3">{t.vnTitle}</span>
            <ul className="space-y-2 text-stone-200">
              {t.vnPlaces.map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#C7A05A] flex-none" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C7A05A] font-semibold mb-3">{t.exportTitle}</span>
            <ul className="space-y-2 text-stone-200">
              {t.exportPlaces.map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full border-[1.5px] border-[#C7A05A] flex-none" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <svg viewBox="0 0 600 420" role="img" aria-label={t.map.ariaLabel} className="geo-map w-full h-auto">
        <g className="routes">
          <g className="r-cis">
            <path className="route" d="M502 325 Q 260 250 48 52" />
            <path className="route" d="M502 325 Q 250 300 58 128" />
            <path className="route" d="M502 325 Q 420 140 338 28" />
          </g>
          <g className="r-intl">
            <path className="route" d="M502 325 Q 300 360 70 246" />
          </g>
        </g>
        <g className="dests">
          <g className="d-cis">
            <Dest x={48} y={52} label={t.map.spb} lx={60} ly={46} />
            <Dest x={58} y={128} label={t.map.novorossiysk} lx={70} ly={122} />
            <Dest x={338} y={28} label={t.map.vladivostok} lx={250} ly={16} />
          </g>
          <g className="d-intl">
            <Dest x={70} y={246} label={t.map.world} lx={82} ly={241} />
          </g>
        </g>
        <path d={VN_OUTLINE} fill="#3A2418" stroke="#C7A05A" strokeWidth="1.2" strokeOpacity="0.7" />
        <ellipse cx="431" cy="339" rx="5" ry="9" fill="#3A2418" stroke="#C7A05A" strokeWidth="1.2" strokeOpacity="0.7" />
        <City x={480} y={79} label={t.map.hanoi} lx={402} ly={74} />
        <City x={541} y={199} label={t.map.danang} lx={470} ly={203} />
        <City x={567} y={288} />
        <City x={546} y={302} label={t.map.dalatNhaTrang} lx={470} ly={268} />
        <City x={502} y={325} r={5} label={t.map.hcmc} lx={510} ly={352} />
        <City x={431} y={339} r={3} label={t.map.phuquoc} lx={372} ly={368} />
        <text x="486" y="398" fill="#C7A05A" fontSize="11" fontWeight="600" letterSpacing="0.6" fontFamily="var(--font-sans), sans-serif">
          {t.map.port}
        </text>
      </svg>
    </div>

    <div className="max-w-[76rem] mx-auto mt-14 grid grid-cols-2 lg:grid-cols-4 gap-6">
      {t.stats.map((s) => (
        <div key={s.label} className="border-l-2 border-[#C7A05A] pl-4">
          <span className="block font-serif text-3xl text-white">{s.value}</span>
          <span className="text-xs text-stone-400">{s.label}</span>
        </div>
      ))}
    </div>
  </section>
);

// ---------------------------------------------------------------------------
// 6. How we work
// ---------------------------------------------------------------------------
export const LandingSteps: React.FC<{ t: LandingDictionary['steps'] }> = ({ t }) => (
  <section id="how" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
    <Eyebrow>{t.eyebrow}</Eyebrow>
    {MARKETS.map((m) => (
      <h2 key={m} data-m={m} className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#20150F] font-normal tracking-tight mb-12">
        {t.title[m]}
      </h2>
    ))}
    {MARKETS.map((m) => (
      <ol key={m} data-m={m} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10">
        {t.items[m].map((step, i) => (
          <li key={step.title} className="relative pr-6">
            <span className="relative z-10 w-12 h-12 rounded-full bg-[#20150F] text-[#E2BA6C] font-serif text-xl grid place-items-center mb-5">
              {i + 1}
            </span>
            {i < 3 && (
              <span
                aria-hidden="true"
                className="hidden lg:block absolute top-6 left-12 right-0 h-px bg-[repeating-linear-gradient(90deg,#C7A05A_0_6px,transparent_6px_12px)]"
              />
            )}
            <h3 className="font-serif text-xl text-[#20150F] mb-2">{step.title}</h3>
            <p className="text-sm text-stone-600 font-light leading-relaxed">{step.desc}</p>
          </li>
        ))}
      </ol>
    ))}
  </section>
);

// ---------------------------------------------------------------------------
// 7. FAQ
// ---------------------------------------------------------------------------
export const LandingFaq: React.FC<{ t: LandingDictionary['faq']; contact: Dictionary['contact'] }> = ({ t, contact }) => (
  <section id="faq" className="bg-[#F4EFE7] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
    <div className="max-w-[76rem] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12">
      <div>
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#20150F] font-normal tracking-tight mb-4">{t.title}</h2>
        {MARKETS.map((m) => (
          <p key={m} data-m={m} className="text-sm sm:text-base text-stone-600 font-light leading-relaxed mb-6">
            {t.lead[m]}
          </p>
        ))}
        <div className="flex flex-wrap gap-3">
          {getContactLinks(contact, 'w-4 h-4').map((c) => (
            <a
              key={c.key}
              data-m={c.markets}
              href={c.href}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#3A2418]/20 hover:border-[#C7A05A] text-sm font-semibold text-[#20150F] transition-colors"
              {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="text-[#98733C]">{c.icon}</span>
              {c.label}
            </a>
          ))}
        </div>
      </div>
      <div>
        {t.items.map((item, i) => (
          <details key={item.q} open={i === 0} className="group border-b border-[#3A2418]/15 py-5">
            <summary className="flex justify-between gap-4 cursor-pointer list-none font-semibold text-[#20150F] text-base sm:text-lg [&::-webkit-details-marker]:hidden">
              {item.q}
              <span className="text-[#C7A05A] text-2xl leading-none transition-transform group-open:rotate-45">+</span>
            </summary>
            {MARKETS.map((m) => (
              <p key={m} data-m={m} className="mt-3 text-sm sm:text-base text-stone-600 font-light leading-relaxed">
                {item.a[m]}
              </p>
            ))}
          </details>
        ))}
      </div>
    </div>
  </section>
);

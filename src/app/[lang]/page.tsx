import { Metadata } from 'next';
import Link from 'next/link';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { Mountain, Flame, Sparkles } from 'lucide-react';
import { getDictionary } from '@/dictionaries/getDictionary';
import { Locale } from '@/dictionaries/types';
import { MARKETS } from '@/data/markets';
import { ContactLinks } from '@/components/market/ContactLinks';
import {
  LandingHero,
  LandingMarkets,
  LandingSegments,
  LandingOffer,
  LandingPrices,
  LandingGeo,
  LandingSteps,
  LandingFaq,
} from '@/components/home/LandingSections';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return [{ lang: 'ru' }, { lang: 'en' }, { lang: 'vi' }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const validLang: Locale = (lang === 'en' || lang === 'vi' || lang === 'ru') ? (lang as Locale) : 'ru';
  const dict = getDictionary(validLang);

  return {
    title: `${dict.home.hero.headline} ${dict.home.hero.headlineAccent}`,
    // Vietnamese pages target local cafés; other languages keep the export positioning
    description: validLang === 'vi' ? dict.landing.hero.vn.sub : dict.home.hero.subhead,
    alternates: {
      canonical: `https://cenlaro.com/${validLang}`,
      languages: {
        ru: 'https://cenlaro.com/ru',
        en: 'https://cenlaro.com/en',
        vi: 'https://cenlaro.com/vi',
      },
    },
    openGraph: {
      siteName: 'CENLARO SELECTED ORIGINS',
      locale: validLang === 'ru' ? 'ru_RU' : validLang === 'vi' ? 'vi_VN' : 'en_US',
      type: 'website',
    },
  };
}

export default async function LocalizedHomePage({ params }: PageProps) {
  const { lang } = await params;
  const validLang: Locale = (lang === 'en' || lang === 'vi' || lang === 'ru') ? (lang as Locale) : 'ru';
  const dict = getDictionary(validLang);

  // Organization Schema with strict VIET BRIDGE legal entity details
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CENLARO SELECTED ORIGINS',
    legalName: 'VIET BRIDGE TRADING IMPORT EXPORT COMPANY LIMITED',
    url: `https://cenlaro.com/${validLang}`,
    logo: 'https://cenlaro.com/logo.png',
    description: dict.footer.brandDesc,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2/11 Ba Diem 4D St, Tien Lan 3, Ba Diem',
      addressLocality: 'Ho Chi Minh City',
      addressCountry: 'VN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales & export',
      email: 'export@cenlaro.com',
      telephone: '+84-794-689-910',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />

      <div className="bg-[#FAF7F2] min-h-screen">
        {/* 1–4: market-aware hero, segments, samples / café trial, open prices */}
        <LandingHero t={dict.landing.hero} contact={dict.contact} />
        <LandingMarkets t={dict.market} hero={dict.landing.hero} lang={validLang} />
        <LandingSegments t={dict.landing.segments} lang={validLang} />
        <LandingOffer t={dict.landing.offer} lang={validLang} />
        <LandingPrices t={dict.landing.prices} lang={validLang} />

        {/* Core Editorial Section: Focus on Arabica & Robusta (What kind of Arabica, What kind of Robusta without dry specs) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C7A05A] font-semibold block mb-2">
              {dict.home.varieties.badge}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#20150F] font-normal tracking-tight mb-4">
              {dict.home.varieties.title}
            </h2>
            <p className="text-sm sm:text-base text-stone-600 font-light leading-relaxed">
              {dict.home.varieties.subtitle}
            </p>
          </div>

          {/* Two Pillars Grid: Highland Arabica vs Fine Robusta */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {/* Pillar 1: Highland Cau Dat Arabica */}
            <div className="bg-white border border-[#3A2418]/10 p-8 sm:p-12 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-[#C7A05A]/50 transition-all duration-300">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#C7A05A]/5 rounded-bl-full pointer-events-none" />
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Mountain className="w-4 h-4 text-[#98733C]" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#98733C] font-semibold">
                      {dict.home.varieties.arabica.badge}
                    </span>
                  </div>
                  <span className="text-xs font-serif italic text-stone-400">
                    {dict.home.varieties.arabica.origin}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#20150F] font-normal mb-4">
                  {dict.home.varieties.arabica.title}
                </h3>

                <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed mb-6">
                  {dict.home.varieties.arabica.desc}
                </p>

                {/* Sensory Notes */}
                <div className="mb-6 pt-4 border-t border-[#3A2418]/10">
                  <span className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold block mb-3">
                    {dict.home.varieties.arabica.notesTitle}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {dict.home.varieties.arabica.notes.map((note) => (
                      <span
                        key={note}
                        className="px-3 py-1.5 bg-[#FAF7F2] border border-[#3A2418]/10 text-[#20150F] text-xs font-serif italic"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#3A2418]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <span className="text-xs text-[#98733C] font-medium tracking-wide">
                  {dict.home.varieties.arabica.character}
                </span>
                <Link
                  href={`/${validLang}/coffee`}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#20150F] hover:text-[#C7A05A] transition-colors"
                >
                  {dict.home.varieties.arabica.link} →
                </Link>
              </div>
            </div>

            {/* Pillar 2: Fine Robusta Buon Ma Thuot */}
            <div className="bg-[#20150F] text-[#F4EFE7] border border-[#3A2418] p-8 sm:p-12 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-[#C7A05A]/50 transition-all duration-300">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#C7A05A]/10 rounded-bl-full pointer-events-none" />
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#E2BA6C]" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#E2BA6C] font-semibold">
                      {dict.home.varieties.robusta.badge}
                    </span>
                  </div>
                  <span className="text-xs font-serif italic text-stone-400">
                    {dict.home.varieties.robusta.origin}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-4">
                  {dict.home.varieties.robusta.title}
                </h3>

                <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed mb-6">
                  {dict.home.varieties.robusta.desc}
                </p>

                {/* Sensory Notes */}
                <div className="mb-6 pt-4 border-t border-[#3A2418]/60">
                  <span className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold block mb-3">
                    {dict.home.varieties.robusta.notesTitle}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {dict.home.varieties.robusta.notes.map((note) => (
                      <span
                        key={note}
                        className="px-3 py-1.5 bg-[#180F0B] border border-[#3A2418] text-[#E2BA6C] text-xs font-serif italic"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#3A2418]/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <span className="text-xs text-[#E2BA6C] font-medium tracking-wide">
                  {dict.home.varieties.robusta.character}
                </span>
                <Link
                  href={`/${validLang}/coffee`}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-white hover:text-[#C7A05A] transition-colors"
                >
                  {dict.home.varieties.robusta.link} →
                </Link>
              </div>
            </div>
          </div>

          {/* Master Blends Harmony Banner */}
          <div className="mt-10 bg-white border border-[#3A2418]/10 p-8 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C7A05A]" />
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C7A05A] font-semibold block">
                    {dict.home.varieties.blendHarmony.badge}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#20150F] font-normal leading-snug">
                  {dict.home.varieties.blendHarmony.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                  {dict.home.varieties.blendHarmony.desc}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/${validLang}/coffee`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#20150F] hover:bg-[#3A2418] text-[#F4EFE7] text-xs uppercase tracking-widest font-semibold transition-all"
                  >
                    {dict.home.varieties.blendHarmony.link} →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dict.home.varieties.blendHarmony.items.map((item) => (
                  <div key={item.ratio} className="p-4 bg-[#FAF7F2] border border-[#3A2418]/10">
                    <span className="font-serif text-lg font-bold text-[#98733C] block mb-1">
                      {item.ratio}
                    </span>
                    <h4 className="font-serif text-sm text-[#20150F] font-medium mb-1">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-stone-600 font-light leading-relaxed">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>


        {/* 5–7: geography, how we work, FAQ */}
        <LandingGeo t={dict.landing.geo} />
        <LandingSteps t={dict.landing.steps} />
        <LandingFaq t={dict.landing.faq} contact={dict.contact} />

        {/* 8: quote form with market-specific fields */}
        <section id="quote-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <QuoteForm
            dict={dict.quoteForm}
            lang={validLang}
            extended={dict.landing.form}
            marketDict={dict.market}
            titleNode={MARKETS.map((m) => (
              <span key={m} data-m={m}>
                {dict.landing.form.title[m]}
              </span>
            ))}
            subtitle={dict.landing.form.lead}
          />
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-stone-500">
            <span>{dict.landing.form.orWrite}:</span>
            <ContactLinks
              dict={dict.contact}
              className="flex flex-wrap justify-center gap-3"
              itemClassName="inline-flex items-center gap-2 px-4 py-2.5 border border-[#3A2418]/20 hover:border-[#C7A05A] text-sm font-semibold text-[#20150F] transition-colors"
            />
          </div>
        </section>
      </div>
    </>
  );
}

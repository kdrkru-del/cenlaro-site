'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types/product';
import { RoastIndicator } from '@/components/product/RoastIndicator';
import { CoffeePlaceholder } from '@/components/product/CoffeePlaceholder';
import { Dictionary, Locale } from '@/dictionaries/types';
import { getProductTranslation } from '@/data/productTranslations';
import { getBrandedCoffee } from '@/data/brandedCoffee';
import { CATEGORY_LABELS, COUNTRY, localizeSpec } from '@/data/specTranslations';

interface ProductCardProps {
  /** One product, or several variants of one branded coffee (whole bean / honey / ground) */
  product: Product | Product[];
  lang?: Locale;
  dict?: Dictionary['catalog'];
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product: productOrVariants,
  lang = 'ru',
  dict,
}) => {
  const variants = Array.isArray(productOrVariants) ? productOrVariants : [productOrVariants];
  const [selected, setSelected] = useState(0);
  const product = variants[selected] ?? variants[0];
  const isGreen = product.category === 'Green Coffee';
  const detailHref = isGreen ? `/${lang}/green-coffee/${product.slug}` : `/${lang}/coffee/${product.slug}`;
  // The product page form is prefilled with this coffee, so the request says what the client wants
  const quoteHref = `${detailHref}#quote-section`;

  const trans = getProductTranslation(product.slug, lang);
  const displayName = trans?.name || product.name;
  const branded = getBrandedCoffee(product.slug, lang);
  // All lots are Vietnamese: always show the localized country name, never the raw English data value
  const displayOrigin = trans?.origin || COUNTRY[lang];
  const displayCategory = trans?.category || CATEGORY_LABELS[lang][product.category] || product.category;
  const displayNotes = trans?.flavorNotes || product.flavorNotes;

  const viewDetailsText = dict?.viewDetails || (lang === 'ru' ? 'Подробнее' : lang === 'vi' ? 'Xem chi tiết' : 'View Details');
  const requestPriceText = dict?.requestPrice || (lang === 'ru' ? 'Запросить цену' : lang === 'vi' ? 'Yêu cầu giá' : 'Request Price');

  const arabicaLabel = lang === 'ru' ? 'Арабика' : 'Arabica';
  const robustaLabel = lang === 'ru' ? 'Робуста' : 'Robusta';

  return (
    <article className="group relative flex flex-col h-full bg-white border border-[#3A2418]/10 hover:border-[#C7A05A]/60 transition-all duration-300 shadow-sm hover:shadow-lg overflow-hidden">
      {/* Visual Header / Synchronized 1:1 Square Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#180F0B]">
        <Link href={detailHref} className="block w-full h-full" tabIndex={-1}>
          <CoffeePlaceholder
            name={branded ? `CENLARO ${branded.line} — ${displayName}` : product.shortName}
            category={product.category}
            roast={product.roast !== 'Unroasted' ? product.roast : undefined}
            image={branded?.image ?? product.images?.[0]}
            className="w-full h-full"
          />
        </Link>

        {/* Subtle Gold line indicator on hover */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#C7A05A] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Card Content — Fixed rhythm and synchronized heights */}
      <div className="flex-1 flex flex-col p-5 bg-[#FCFAF7] group-hover:bg-white transition-colors duration-300">
        
        {/* Country Label + Category */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[10px] uppercase tracking-[0.25em] font-medium text-[#C7A05A]">
            {displayOrigin}
          </span>
          <span className="text-[9px] uppercase tracking-wider text-stone-400 font-mono">
            {displayCategory}
          </span>
        </div>

        {/* Short, Clean Main Title with fixed min-height for uniform alignment */}
        <h3 className="font-serif text-base sm:text-lg text-[#20150F] font-medium leading-snug group-hover:text-[#98733C] transition-colors duration-200 min-h-[2.8rem] flex items-center">
          {branded ? (
            <Link href={detailHref} className="block">
              <span className="block text-xl sm:text-2xl leading-tight">{branded.line}</span>
              <span className="mt-1 block font-sans text-[11px] font-medium leading-snug text-stone-500">{displayName}</span>
            </Link>
          ) : (
            <Link href={detailHref} className="line-clamp-2">
              {displayName}
            </Link>
          )}
        </h3>

        {/* Whole bean / ground switch of a branded coffee */}
        {branded && variants.length > 1 && (
          <div role="group" aria-label={branded.line} className="mt-3 flex border border-[#3A2418]/20">
            {variants.map((v, i) => (
              <button
                key={v.slug}
                type="button"
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
                className={`flex-1 min-h-10 px-1 text-[11px] font-semibold leading-tight cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#98733C] ${
                  i === selected ? 'bg-[#20150F] text-[#F4EFE7]' : 'bg-white text-[#3A2418] hover:bg-[#F4EFE7]'
                }`}
              >
                {getBrandedCoffee(v.slug, lang)?.variantLabel}
              </button>
            ))}
          </div>
        )}

        {/* Subtle Characteristic Badge or Ratio */}
        <div className="mt-2 min-h-[1.5rem] flex items-center">
          {product.coffeeType === 'Blend' ? (
            <span className="font-mono text-[11px] text-[#3A2418] bg-[#F4EFE7] px-2 py-0.5 rounded border border-[#3A2418]/10">
              {product.arabica}% {arabicaLabel} • {product.robusta}% {robustaLabel}
            </span>
          ) : product.roast && product.roast !== 'Unroasted' ? (
            <RoastIndicator roast={product.roast} lang={lang} />
          ) : (
            <span className="text-[11px] text-stone-500 font-mono">
              {localizeSpec(product.coffeeType, lang)} • {localizeSpec(product.format, lang)}
            </span>
          )}
        </div>

        {/* Sensory Notes */}
        <p className="mt-2.5 text-xs text-stone-600 line-clamp-1 italic font-serif">
          {displayNotes.join(' • ')}
        </p>

        {/* Synchronized Actions CTA locked to bottom */}
        <div className="mt-auto pt-4 border-t border-[#3A2418]/10 flex items-center justify-between gap-2">
          <Link
            href={detailHref}
            className="text-[11px] uppercase tracking-widest font-medium text-[#20150F] hover:text-[#98733C] transition-colors flex items-center gap-1"
          >
            {viewDetailsText}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>

          <Link
            href={quoteHref}
            className="px-3 py-1.5 bg-[#20150F] hover:bg-[#3A2418] text-[#F4EFE7] text-[10px] tracking-widest uppercase font-medium transition-all duration-300 border border-[#C7A05A]/30 hover:border-[#C7A05A]"
          >
            {requestPriceText}
          </Link>
        </div>
      </div>
    </article>
  );
};

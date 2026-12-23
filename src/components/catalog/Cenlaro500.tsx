'use client';

import React, { useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { Locale } from '@/dictionaries/types';
import { getAssetUrl } from '@/lib/basePath';

export interface Cenlaro500Item {
  id: string;
  line: string;
  format: string;
  weight: string;
  variant: string;
  description: string;
  alt: string;
  image: string;
}

interface Cenlaro500Props {
  lang: Locale;
  /** One locale from src/data/cenlaro500.json */
  data: { title: string; quote: string; items: Cenlaro500Item[] };
}

const UI: Record<Locale, { close: string; zoom: string; format: string }> = {
  ru: { close: 'Закрыть', zoom: 'Увеличить этикетку', format: 'Вид кофе' },
  en: { close: 'Close', zoom: 'Enlarge label', format: 'Coffee format' },
  vi: { close: 'Đóng', zoom: 'Phóng to nhãn', format: 'Loại cà phê' },
};

const LabelImage: React.FC<{ item: Cenlaro500Item; className: string; lazy?: boolean }> = ({ item, className, lazy }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={getAssetUrl(item.image)}
    alt={item.alt}
    width={1100}
    height={1320}
    loading={lazy ? 'lazy' : undefined}
    className={className}
  />
);

const CoffeeCard: React.FC<{ variants: Cenlaro500Item[]; lang: Locale; onZoom: (item: Cenlaro500Item) => void }> = ({
  variants,
  lang,
  onZoom,
}) => {
  const [format, setFormat] = useState('whole-bean');
  const item = variants.find((v) => v.format === format) ?? variants[0];

  return (
    <article
      data-variant={item.id}
      className="flex flex-col bg-white border border-[#3A2418]/10 hover:border-[#C7A05A]/60 shadow-sm hover:shadow-lg transition-all duration-300"
    >
      <button
        type="button"
        onClick={() => onZoom(item)}
        aria-label={`${UI[lang].zoom}: ${item.alt}`}
        className="group relative block w-full cursor-zoom-in bg-white p-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#98733C]"
      >
        <LabelImage item={item} lazy className="block w-full h-auto aspect-[5/6] object-contain" />
      </button>

      <div className="flex flex-1 flex-col gap-4 border-t border-[#3A2418]/10 bg-[#FCFAF7] p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-2xl leading-tight text-[#20150F]">{item.line}</h3>
          <span className="whitespace-nowrap text-sm font-semibold text-[#785522]">{item.weight}</span>
        </div>

        <div role="group" aria-label={`${UI[lang].format}: ${item.line}`} className="grid grid-cols-2 border border-[#3A2418]/20">
          {variants.map((v) => {
            const active = v.id === item.id;
            return (
              <button
                key={v.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFormat(v.format)}
                className={`min-h-11 px-2 py-2 text-xs font-semibold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#98733C] ${
                  active ? 'bg-[#20150F] text-[#F4EFE7]' : 'bg-white text-[#3A2418] hover:bg-[#F4EFE7]'
                }`}
              >
                {v.variant}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="text-sm leading-relaxed text-stone-700">
          {item.description}
        </p>
      </div>
    </article>
  );
};

/** Branded 500 g range: six coffees, each switchable between whole bean and ground. */
export const Cenlaro500: React.FC<Cenlaro500Props> = ({ lang, data }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState<Cenlaro500Item | null>(null);

  // Group by product line, keeping the order of the JSON
  const lines = [...new Set(data.items.map((i) => i.line))].map((line) => data.items.filter((i) => i.line === line));

  const openZoom = (item: Cenlaro500Item) => {
    setZoomed(item);
    dialogRef.current?.showModal(); // native modal: focus trap, Escape and focus return come for free
  };

  return (
    <section
      id="cenlaro-500g"
      aria-labelledby="cenlaro-500g-title"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 id="cenlaro-500g-title" className="font-serif text-3xl sm:text-4xl text-[#20150F] font-normal tracking-tight">
          {data.title}
        </h2>
        <a
          href="#quote-section"
          className="inline-flex min-h-11 items-center gap-2 bg-[#C7A05A] hover:bg-[#B38B42] px-6 py-3 text-xs uppercase tracking-widest font-semibold text-[#20150F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20150F]"
        >
          {data.quote} <span aria-hidden="true">↓</span>
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {lines.map((variants) => (
          <CoffeeCard key={variants[0].line} variants={variants} lang={lang} onZoom={openZoom} />
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={zoomed?.alt}
        onClose={() => setZoomed(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[94dvh] max-w-[94vw] overflow-hidden bg-white p-0 shadow-2xl backdrop:bg-[#20150F]/85"
      >
        <div className="flex justify-end border-b border-[#3A2418]/10">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="inline-flex min-h-11 items-center gap-2 px-4 text-sm font-semibold text-[#20150F] hover:text-[#98733C] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#98733C]"
          >
            {UI[lang].close} <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        {zoomed && <LabelImage item={zoomed} className="block h-auto w-auto max-h-[calc(94dvh-3rem)] max-w-full object-contain" />}
      </dialog>
    </section>
  );
};

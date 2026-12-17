import React from 'react';
import { ArrowRight, Check, Compass, Snowflake } from 'lucide-react';
import type { Language, PageId } from '../../types';
import { ANTARCTICA_NAV, antarcticaContent, type AntarcticaPageId } from '../../data/antarcticaContent';
import { SafeImage } from '../SafeImage';

interface AntarcticaViewProps {
  page: AntarcticaPageId;
  language?: Language;
  onNavigate: (page: PageId) => void;
}

export const AntarcticaView: React.FC<AntarcticaViewProps> = ({ page, language = 'es', onNavigate }) => {
  const content = antarcticaContent(page);
  const otherPages = ANTARCTICA_NAV.filter((item) => item.page !== page);

  return (
    <div className="pb-24">
      <section className="relative overflow-hidden bg-[#0E2233] text-white">
        <SafeImage
          src={content.image}
          alt={content.imageAlt[language]}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E2233] via-[#0E2233]/60 to-stone-950/30" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-20 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-md border border-sky-200/30 bg-[#0E2233]/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-sky-200 backdrop-blur-md">
            <Snowflake className="h-3.5 w-3.5" />
            <span>{content.kicker[language]}</span>
          </div>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-6xl">
            {content.title[language]}
          </h1>
          <p className="mt-5 max-w-3xl text-base font-light leading-relaxed text-stone-100 sm:text-lg">
            {content.intro[language]}
          </p>
          <ul className="mt-8 grid max-w-3xl gap-2 sm:grid-cols-2">
            {content.highlights[language].map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-sm text-stone-100">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav aria-label={language === 'en' ? 'Antarctica section' : 'Sección Antártida'} className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {ANTARCTICA_NAV.map((item) => (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                item.page === page
                  ? 'bg-[#0E2233] text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-sky-50 hover:text-[#0E2233]'
              }`}
              aria-current={item.page === page ? 'page' : undefined}
            >
              {item.label[language]}
            </button>
          ))}
        </div>
      </nav>

      <article className="mx-auto max-w-4xl space-y-14 px-4 pt-14 sm:px-6 lg:px-8">
        {content.sections.map((section) => (
          <section key={section.heading[language]} className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">{section.heading[language]}</h2>
            {section.paragraphs[language].map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="leading-relaxed text-stone-700">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="grid gap-2 rounded-2xl border border-sky-100 bg-sky-50/70 p-5 sm:grid-cols-2">
                {section.bullets[language].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm text-stone-800">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2C7A9C]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="rounded-3xl bg-[#142B1F] p-6 text-white sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A373]">
            <Compass className="h-4 w-4" />
            <span>{language === 'en' ? 'Keep exploring the far south' : 'Sigue explorando el extremo sur'}</span>
          </div>
          <h2 className="mt-3 font-serif text-2xl font-bold sm:text-3xl">
            {language === 'en' ? 'Patagonia + Antarctica, one journey' : 'Patagonia + Antártida, un solo viaje'}
          </h2>
          <p className="mt-3 max-w-2xl font-light leading-relaxed text-stone-200">
            {language === 'en'
              ? 'Combine glaciers, Torres del Paine and Tierra del Fuego with your expedition, or keep reading the Antarctica guides.'
              : 'Combina glaciares, Torres del Paine y Tierra del Fuego con tu expedición, o sigue leyendo las guías de la Antártida.'}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('antartida-itinerarios')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#D4A373] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#142B1F] transition-colors hover:bg-[#C48D57]"
            >
              <span>{language === 'en' ? 'Combined itineraries' : 'Itinerarios combinados'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('destinos')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/20"
            >
              <span>{language === 'en' ? 'Patagonia destinations' : 'Destinos de la Patagonia'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <ul className="mt-8 grid gap-2 border-t border-white/15 pt-6 sm:grid-cols-2">
            {otherPages.map((item) => (
              <li key={item.page}>
                <button
                  onClick={() => onNavigate(item.page)}
                  className="group inline-flex cursor-pointer items-center gap-2 text-left text-sm text-stone-200 transition-colors hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5 text-[#D4A373] transition-transform group-hover:translate-x-0.5" />
                  <span>{item.label[language]}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
};

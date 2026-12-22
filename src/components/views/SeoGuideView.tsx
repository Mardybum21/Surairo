import React from 'react';
import { ArrowRight, Check, Compass } from 'lucide-react';
import type { Language, PageId } from '../../types';
import { seoGuideContent, type SeoGuidePageId } from '../../data/seoGuides';
import { SafeImage } from '../SafeImage';

interface SeoGuideViewProps {
  page: SeoGuidePageId;
  language?: Language;
  onNavigate: (page: PageId) => void;
}

export const SeoGuideView: React.FC<SeoGuideViewProps> = ({ page, language = 'es', onNavigate }) => {
  const content = seoGuideContent(page);
  return (
    <div className="pb-24">
      <section className="relative overflow-hidden bg-[#142B1F] text-white">
        <SafeImage src={content.image} alt={content.imageAlt[language]} className="absolute inset-0 h-full w-full object-cover opacity-70" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-[#142B1F] via-[#142B1F]/60 to-stone-950/30" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-20 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald-200/30 bg-[#142B1F]/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200 backdrop-blur-md">
            <Compass className="h-3.5 w-3.5" />
            <span>{content.kicker[language]}</span>
          </div>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-6xl">{content.title[language]}</h1>
          <p className="mt-5 max-w-3xl text-base font-light leading-relaxed text-stone-100 sm:text-lg">{content.intro[language]}</p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-emerald-200">
            {language === 'en' ? `Checked and updated: ${content.updated}` : `Verificado y actualizado: ${content.updated}`}
          </p>
          <ul className="mt-8 grid max-w-3xl gap-2 sm:grid-cols-2">
            {content.highlights[language].map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-sm text-stone-100">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-14 px-4 pt-14 sm:px-6 lg:px-8">
        {content.sections.map((section) => (
          <section key={section.heading[language]} className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">{section.heading[language]}</h2>
            {section.paragraphs[language].map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="leading-relaxed text-stone-700">{paragraph}</p>
            ))}
            {section.bullets && (
              <ul className="grid gap-2 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 sm:grid-cols-2">
                {section.bullets[language].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm text-stone-800">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6B4F]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {content.table && (
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">{content.table.caption[language]}</h2>
            <div className="overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#142B1F] text-white">
                  <tr>{content.table.headers[language].map((header) => (<th key={header} scope="col" className="px-4 py-3 font-semibold">{header}</th>))}</tr>
                </thead>
                <tbody>
                  {content.table.rows[language].map((row) => (
                    <tr key={row.join('|')} className="border-t border-stone-200 odd:bg-white even:bg-stone-50">
                      {row.map((cell, index) => (<td key={`${cell}-${index}`} className={`px-4 py-3 align-top ${index === 0 ? 'font-semibold text-stone-900' : 'text-stone-700'}`}>{cell}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm italic leading-relaxed text-stone-500">{content.table.note[language]}</p>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">{language === 'en' ? 'Frequently asked questions' : 'Preguntas frecuentes'}</h2>
          <div className="space-y-3">
            {content.faqs.map((faq) => (
              <details key={faq.question[language]} className="rounded-2xl border border-stone-200 bg-white p-5">
                <summary className="cursor-pointer font-semibold text-stone-900">{faq.question[language]}</summary>
                <p className="mt-3 leading-relaxed text-stone-700">{faq.answer[language]}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-stone-900">{language === 'en' ? 'Sources checked' : 'Fuentes contrastadas'}</h2>
          <ul className="space-y-1 text-sm">
            {content.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-[#2F6B4F] underline">{source.label}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl bg-[#142B1F] p-6 text-white sm:p-8">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">{language === 'en' ? 'Keep planning your southern journey' : 'Sigue planificando tu viaje austral'}</h2>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {content.related.map((item) => (
              <li key={item.page}>
                <button onClick={() => onNavigate(item.page)} className="group inline-flex cursor-pointer items-center gap-2 text-left text-sm text-stone-200 transition-colors hover:text-white">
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

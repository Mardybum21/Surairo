import React from 'react';
import { ARTICLES } from '../../data/patagoniaData';
import { Article, Language, PageId } from '../../types';
import { BookOpen, Clock, Calendar, ArrowRight, User, CheckCircle2 } from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { detailRoutePath, routePath } from '../../seo/routes';

interface ArticlesViewProps {
  onSelectArticle: (article: Article) => void;
  onNavigate?: (page: PageId) => void;
  language?: Language;
}

const GUIDE_LINKS: { page: PageId; title: Record<Language, string>; text: Record<Language, string> }[] = [
  {
    page: 'itinerarios',
    title: { es: 'Itinerarios por la Patagonia de 7, 14 y 21 días', en: 'Patagonia itineraries for 7, 14 and 21 days' },
    text: { es: 'Rutas con distancias y etapas reales entre El Calafate, El Chaltén, Torres del Paine y Ushuaia.', en: 'Routes with real distances and stages across El Calafate, El Chaltén, Torres del Paine and Ushuaia.' },
  },
  {
    page: 'guia-costo-patagonia',
    title: { es: 'Cuánto cuesta viajar a la Patagonia', en: 'How much a Patagonia trip costs' },
    text: { es: 'Presupuesto orientativo por día y ejemplos de 7 y 14 días para planificar sin sorpresas.', en: 'Indicative daily budgets and 7 and 14-day examples to plan without surprises.' },
  },
  {
    page: 'guia-mejor-epoca-patagonia',
    title: { es: 'Mejor época para viajar a la Patagonia, mes a mes', en: 'Best time to visit Patagonia, month by month' },
    text: { es: 'Trekking, ballenas, pingüinos, otoño y nieve: cuándo ir según tu plan.', en: 'Trekking, whales, penguins, autumn colours and snow: when to go by plan.' },
  },
  {
    page: 'guia-ushuaia-2-dias',
    title: { es: 'Qué ver en Ushuaia en 2 días', en: 'What to see in Ushuaia in 2 days' },
    text: { es: 'Parque Nacional Tierra del Fuego y canal Beagle, el plan clásico del fin del mundo.', en: 'Tierra del Fuego National Park and the Beagle Channel, the classic end-of-the-world plan.' },
  },
  {
    page: 'antartida-drake-vs-aerocrucero',
    title: { es: 'Drake o aerocrucero para llegar a la Antártida', en: 'Drake Passage or fly-cruise to Antarctica' },
    text: { es: 'Mareo, tiempo, riesgo meteorológico y costo: cómo decidir tu expedición.', en: 'Seasickness, time, weather risk and cost: how to decide your expedition.' },
  },
  {
    page: 'antartida-costo-2027',
    title: { es: 'Cuánto cuesta viajar a la Antártida en 2027', en: 'How much an Antarctica trip costs in 2027' },
    text: { es: 'Rangos orientativos por tipo de expedición y los gastos que no salen en la portada.', en: 'Indicative ranges by expedition type and the costs that never make the headline.' },
  },
  {
    page: 'antartida-solo-sin-suplemento',
    title: { es: 'Antártida en solitario sin suplemento individual', en: 'Solo Antarctica without the single supplement' },
    text: { es: 'Compartir cabina y cupos individuales: cómo evitar el suplemento single.', en: 'Cabin sharing and solo quotas: how to avoid the single supplement.' },
  },
  {
    page: 'antartida-itinerarios',
    title: { es: 'Patagonia y Antártida en un solo viaje: 14, 21 y 28 días', en: 'Patagonia and Antarctica in one trip: 14, 21 and 28 days' },
    text: { es: 'El viaje austral completo, ordenado con márgenes de embarque realistas.', en: 'The complete southern journey, ordered with realistic embarkation buffers.' },
  },
  {
    page: 'antartida-equipaje',
    title: { es: 'Cómo no pasar frío en la Antártida: equipaje y capas', en: 'How to stay warm in Antarctica: packing and layers' },
    text: { es: 'Sistema de tres capas, qué presta el operador y lista de equipaje para desembarcar.', en: 'The three-layer system, what the operator provides and a landing packing list.' },
  },
  {
    page: 'antartida-guia',
    title: { es: 'Cómo viajar a la Antártida: guía completa', en: 'How to travel to Antarctica: complete guide' },
    text: { es: 'Desde Ushuaia o Punta Arenas, temporada, duración y reserva paso a paso.', en: 'From Ushuaia or Punta Arenas, season, duration and booking step by step.' },
  },
];

export const ArticlesView: React.FC<ArticlesViewProps> = ({
  onSelectArticle,
  onNavigate,
  language = 'es',
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title & SEO Hierarchy */}
      <div className="max-w-3xl space-y-3">
        <div className="flex items-center gap-2 text-xs uppercase font-semibold tracking-widest text-[#2C7A9C]">
          <BookOpen className="w-4 h-4 text-[#D4A373]" />
          <span>{language === 'en' ? 'SURARIO · Travel Guides' : 'SURARIO · Guías de Viaje'}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight">
          {language === 'en' ? 'Patagonia Travel Guide' : 'Guía de Viaje de la Patagonia'}
        </h1>
        <p className="text-base text-stone-600 leading-relaxed font-light">
          {language === 'en'
            ? 'Everything to plan a trip to Argentine and Chilean Patagonia in one place: itineraries by trip length, indicative budgets, the best time for each plan, and guides to Ushuaia, glaciers and Torres del Paine, with Antarctica one step beyond.'
            : 'Todo para preparar tu viaje a la Patagonia argentina y chilena en un solo lugar: itinerarios según los días que tengas, presupuesto orientativo, mejor época para cada plan y guías de Ushuaia, glaciares y Torres del Paine, con la Antártida a un paso.'}
        </p>
      </div>

      {/* Core guides: internal links to the pages that answer search intent */}
      <section aria-label={language === 'en' ? 'Start planning' : 'Empieza a planificar'} className="space-y-4">
        <h2 className="text-2xl font-serif font-bold text-stone-900">
          {language === 'en' ? 'Start planning your Patagonia trip' : 'Empieza a planificar tu viaje a la Patagonia'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GUIDE_LINKS.map((link) => (
            <a
              key={link.page}
              href={routePath(link.page, language)}
              onClick={(event) => {
                if (onNavigate) {
                  event.preventDefault();
                  onNavigate(link.page);
                }
              }}
              className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm hover:shadow-md transition-all group block"
            >
              <span className="font-serif font-bold text-stone-900 group-hover:text-[#142B1F] leading-snug block">
                {link.title[language]}
              </span>
              <span className="text-xs text-stone-600 leading-relaxed block mt-2">{link.text[language]}</span>
              <span className="font-semibold text-[#142B1F] text-xs flex items-center gap-1 mt-3">
                {language === 'en' ? 'Read the guide' : 'Leer la guía'} <ArrowRight className="w-3.5 h-3.5 text-[#D4A373]" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Lead Article */}
      {ARTICLES.length > 0 && (
        <a
          href={detailRoutePath('article', ARTICLES[0].id, language)}
          onClick={(e) => { e.preventDefault(); onSelectArticle(ARTICLES[0]); }}
          className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-all cursor-pointer grid grid-cols-1 lg:grid-cols-12 group"
        >
          <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto overflow-hidden bg-stone-900">
            <SafeImage
              src={ARTICLES[0].image}
              alt={language === 'en' ? (ARTICLES[0].titleEn ?? ARTICLES[0].title) : ARTICLES[0].title}
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#142B1F]/80 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 bg-[#142B1F]/85 text-[#D4A373] text-xs px-3.5 py-1 rounded-md font-semibold tracking-wider uppercase backdrop-blur-xs">
              {language === 'en' ? 'SURARIO Featured Guide' : 'Guía Destacada SURARIO'}
            </div>
            <div className="absolute bottom-3 left-4 text-xs text-stone-300 font-light">
              {language === 'en' ? 'Photo:' : 'Foto:'} {ARTICLES[0].photoCredit}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span className="font-semibold text-[#142B1F]">{language === 'en' ? (ARTICLES[0].categoryEn ?? ARTICLES[0].category) : ARTICLES[0].category}</span>
                <span aria-hidden="true">·</span>
                <span>{language === 'en' ? (ARTICLES[0].readTimeEn ?? ARTICLES[0].readTime) : ARTICLES[0].readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 group-hover:text-[#142B1F] transition-colors leading-tight">
                {language === 'en' ? (ARTICLES[0].titleEn ?? ARTICLES[0].title) : ARTICLES[0].title}
              </h2>

              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-serif">
                {language === 'en' ? (ARTICLES[0].excerptEn ?? ARTICLES[0].excerpt) : ARTICLES[0].excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#142B1F] text-[#D4A373] flex items-center justify-center font-bold text-xs">
                  {ARTICLES[0].author.charAt(0)}
                </div>
                <div>
                  <span className="font-semibold text-stone-900 block">{ARTICLES[0].author}</span>
                  <span className="text-stone-500 text-[11px]">{language === 'en' ? (ARTICLES[0].authorRoleEn ?? ARTICLES[0].authorRole) : ARTICLES[0].authorRole}</span>
                </div>
              </div>
              <span className="font-semibold text-[#142B1F] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                {language === 'en' ? 'Read Full Guide' : 'Leer Completo'} <ArrowRight className="w-3.5 h-3.5 text-[#D4A373]" />
              </span>
            </div>
          </div>
        </a>
      )}

      {/* Secondary Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        {ARTICLES.slice(1).map((article) => (
          <a
            key={article.id}
            href={detailRoutePath('article', article.id, language)}
            onClick={(e) => { e.preventDefault(); onSelectArticle(article); }}
            className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="relative aspect-16/10 w-full overflow-hidden bg-stone-900">
                <SafeImage
                  src={article.image}
                  alt={language === 'en' ? (article.titleEn ?? article.title) : article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B1F]/70 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 bg-[#142B1F]/80 text-[#D4A373] text-xs px-2.5 py-1 rounded font-medium">
                  {language === 'en' ? (article.categoryEn ?? article.category) : article.category}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <Clock className="w-3.5 h-3.5 text-stone-400" />
                  <span>{language === 'en' ? (article.readTimeEn ?? article.readTime) : article.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                </div>

                <h3 className="text-xl font-serif font-bold text-stone-900 group-hover:text-[#142B1F] transition-colors">
                  {language === 'en' ? (article.titleEn ?? article.title) : article.title}
                </h3>

                <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed font-serif">
                  {language === 'en' ? (article.excerptEn ?? article.excerpt) : article.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 flex items-center justify-between text-xs">
              <span className="text-stone-500">{language === 'en' ? 'By' : 'Por'} {article.author}</span>
              <span className="font-semibold text-[#142B1F] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                {language === 'en' ? 'Read article' : 'Leer artículo'} <ArrowRight className="w-3.5 h-3.5 text-[#D4A373]" />
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Sustainable ethics banner */}
      <div className="p-8 rounded-3xl bg-[#FAF8F5] border border-stone-300 space-y-3">
        <h3 className="text-base font-serif font-bold text-[#142B1F] flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[#2C7A9C]" />
          <span>{language === 'en' ? 'Conservation Principles & Ethical Hiking' : 'Principios de Conservación y Senderismo Ético'}</span>
        </h3>
        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-light">
          {language === 'en'
            ? 'Open campfires are strictly forbidden across national parks in Argentina and Chile. Following catastrophic historical fires in Torres del Paine, lighting camp stoves outside designated shelter zones results in immediate expulsion and legal prosecution. Always pack out all personal waste back to gateway cities.'
            : 'En los parques nacionales de Argentina y Chile está estrictamente prohibido hacer fuego en áreas no designadas. Tras los incendios históricos en Torres del Paine, las sanciones por encender hornillos fuera de refugios autorizados conllevan la expulsión inmediata del país. Recuerda regresar con todos tus residuos a los centros urbanos.'}
        </p>
      </div>

    </div>
  );
};

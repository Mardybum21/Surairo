/**
 * Prerender SEO estático para SURARIO.
 *
 * Se ejecuta después de `vite build` (ver script "build" en package.json).
 * Genera, para cada ruta pública en /es y /en, un index.html con:
 *  - title, description, canonical, hreflang (es/en/x-default)
 *  - OpenGraph + Twitter Card con og:image absoluta
 *  - JSON-LD WebSite/WebPage con URLs absolutas
 *  - contenido estático visible para crawlers (h1 + texto + enlaces internos)
 *    dentro de #root, que React reemplaza al montar la app.
 * También genera dist/sitemap.xml (URLs absolutas, con alternates hreflang)
 * y dist/robots.txt (Disallow /admin, Sitemap absoluto).
 *
 * Dominio: variable SITE_URL (o VITE_SITE_URL). Por defecto
 * https://surario.com — PENDIENTE DE CONFIRMAR por Joan antes de publicar.
 * Si el dominio real es otro, definir SITE_URL en Vercel y volver a desplegar;
 * canonical, sitemap y robots se regeneran solos.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DETAIL_ROUTES, DESTINATION_ROUTES, SEO_ROUTES, detailRoutePath, destinationRoutePath, routePath, seasonEn, type DetailSeoRoute, type DestinationSeoRoute, type SeoRoute } from '../src/seo/routes';
import { ACCOMMODATIONS, ACTIVITIES, ARTICLES, DESTINATIONS } from '../src/data/patagoniaData';
import { ANTARCTICA_PAGES } from '../src/data/antarcticaContent';
import { SEO_GUIDES } from '../src/data/seoGuides';
import type { Language } from '../src/types';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');

const SITE_URL = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://surario.com').replace(/\/+$/, '');
const OG_IMAGE_PATH = '/images/patagonia_hero_fitzroy_1793178445653.jpg';
const LANGUAGES: Language[] = ['es', 'en'];

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function absolute(pathname: string): string {
  return `${SITE_URL}${pathname}`;
}

function headTags(route: SeoRoute, language: Language): string {
  const canonical = absolute(routePath(route.page, language));
  const title = route.title[language];
  const description = route.description[language];
  const ogImage = absolute(OG_IMAGE_PATH);
  const locale = language === 'es' ? 'es_ES' : 'en_US';
  const altLocale = language === 'es' ? 'en_US' : 'es_ES';
  const antarctica = [...ANTARCTICA_PAGES, ...SEO_GUIDES].find((item) => item.page === route.page);
  const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebSite',
        name: 'SURARIO',
        url: absolute(routePath('inicio', language)),
        sameAs: ['https://www.instagram.com/surairo.travel/', 'https://www.pinterest.com/surairopatagonia/'],
        inLanguage: ['es', 'en'],
        description: SEO_ROUTES[0].description[language],
      },
      {
        '@type': 'WebPage',
        name: title,
        description,
        url: canonical,
        inLanguage: language,
        isPartOf: { '@type': 'WebSite', name: 'SURARIO', url: SITE_URL },
        primaryImageOfPage: ogImage,
        ...(antarctica?.updated ? { dateModified: antarctica.updated } : {}),
      },
  ];
  if ((route.page.startsWith('antartida') && route.page !== 'antartida') || route.page.startsWith('guia-')) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SURARIO', item: absolute(routePath('inicio', language)) },
        { '@type': 'ListItem', position: 2, name: route.page.startsWith('guia-') ? (language === 'en' ? 'Guides' : 'Guías') : (language === 'en' ? 'Antarctica' : 'Antártida'), item: absolute(routePath(route.page.startsWith('guia-') ? 'guias' : 'antartida', language)) },
        { '@type': 'ListItem', position: 3, name: title, item: canonical },
      ],
    });
  }
  if (antarctica?.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: antarctica.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question[language],
        acceptedAnswer: { '@type': 'Answer', text: faq.answer[language] },
      })),
    });
  }
  const jsonLd = { '@context': 'https://schema.org', '@graph': graph };
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<link rel="alternate" hreflang="es" href="${absolute(routePath(route.page, 'es'))}" />`,
    `<link rel="alternate" hreflang="en" href="${absolute(routePath(route.page, 'en'))}" />`,
    `<link rel="alternate" hreflang="x-default" href="${absolute(routePath(route.page, 'es'))}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="SURARIO" />`,
    `<meta property="og:locale" content="${locale}" />`,
    `<meta property="og:locale:alternate" content="${altLocale}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:alt" content="Fitz Roy, Patagonia" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  ].join('\n    ');
}

function staticBody(route: SeoRoute, language: Language): string {
  const other: Language = language === 'es' ? 'en' : 'es';
  const nav = SEO_ROUTES.filter((r) => r.priority >= 0.5)
    .map((r) => `<li><a href="${routePath(r.page, language)}">${esc(r.heading[language])}</a></li>`)
    .join('');
  const antarctica = [...ANTARCTICA_PAGES, ...SEO_GUIDES].find((item) => item.page === route.page);
  let article = '';
  if (antarctica) {
    const sections = antarctica.sections
      .map((section) => `<section><h2>${esc(section.heading[language])}</h2>${section.paragraphs[language].map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}${section.bullets ? `<ul>${section.bullets[language].map((bullet) => `<li>${esc(bullet)}</li>`).join('')}</ul>` : ''}</section>`)
      .join('');
    const table = antarctica.table
      ? `<section><h2>${esc(antarctica.table.caption[language])}</h2><table><thead><tr>${antarctica.table.headers[language].map((header) => `<th>${esc(header)}</th>`).join('')}</tr></thead><tbody>${antarctica.table.rows[language].map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table><p>${esc(antarctica.table.note[language])}</p></section>`
      : '';
    const faqs = antarctica.faqs?.length
      ? `<section><h2>${language === 'en' ? 'Frequently asked questions' : 'Preguntas frecuentes'}</h2>${antarctica.faqs.map((faq) => `<h3>${esc(faq.question[language])}</h3><p>${esc(faq.answer[language])}</p>`).join('')}</section>`
      : '';
    const updated = antarctica.updated
      ? `<p>${language === 'en' ? 'Checked and updated' : 'Verificado y actualizado'}: ${antarctica.updated}</p>`
      : '';
    const sources = 'sources' in antarctica && antarctica.sources?.length
      ? `<section><h2>${language === 'en' ? 'Sources checked' : 'Fuentes contrastadas'}</h2><ul>${antarctica.sources.map((source) => `<li><a href="${esc(source.url)}" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join('')}</ul></section>`
      : '';
    const related = 'related' in antarctica && antarctica.related?.length && typeof antarctica.related[0] === 'object'
      ? `<nav aria-label="${language === 'en' ? 'Related guides' : 'Guías relacionadas'}"><ul>${(antarctica.related as { page: never; label: Record<Language, string> }[]).map((item) => `<li><a href="${routePath(item.page, language)}">${esc(item.label[language])}</a></li>`).join('')}</ul></nav>`
      : '';
    article = `${updated}<p>${esc(antarctica.intro[language])}</p>${sections}${table}${faqs}${sources}${related}`;
  }
  const guideLinks: { page: Parameters<typeof routePath>[0]; label: Record<Language, string> }[] = [
    { page: 'itinerarios', label: { es: 'Itinerarios por la Patagonia de 7, 14 y 21 días', en: 'Patagonia itineraries for 7, 14 and 21 days' } },
    { page: 'guia-costo-patagonia', label: { es: 'Cuánto cuesta viajar a la Patagonia', en: 'How much a Patagonia trip costs' } },
    { page: 'guia-mejor-epoca-patagonia', label: { es: 'Mejor época para viajar a la Patagonia, mes a mes', en: 'Best time to visit Patagonia, month by month' } },
    { page: 'guia-ushuaia-2-dias', label: { es: 'Qué ver en Ushuaia en 2 días', en: 'What to see in Ushuaia in 2 days' } },
    { page: 'antartida-drake-vs-aerocrucero', label: { es: 'Drake o aerocrucero para llegar a la Antártida', en: 'Drake Passage or fly-cruise to Antarctica' } },
    { page: 'antartida-costo-2027', label: { es: 'Cuánto cuesta viajar a la Antártida en 2027', en: 'How much an Antarctica trip costs in 2027' } },
    { page: 'antartida-solo-sin-suplemento', label: { es: 'Antártida en solitario sin suplemento individual', en: 'Solo Antarctica without the single supplement' } },
    { page: 'antartida-itinerarios', label: { es: 'Patagonia y Antártida en un solo viaje: 14, 21 y 28 días', en: 'Patagonia and Antarctica in one trip: 14, 21 and 28 days' } },
    { page: 'antartida-equipaje', label: { es: 'Cómo no pasar frío en la Antártida: equipaje y capas', en: 'How to stay warm in Antarctica: packing and layers' } },
    { page: 'antartida-guia', label: { es: 'Cómo viajar a la Antártida: guía completa', en: 'How to travel to Antarctica: complete guide' } },
  ];
  const destinationLinks = route.page === 'destinos'
    ? `<section><h2>${language === 'en' ? 'All Patagonia destinations' : 'Todos los destinos de la Patagonia'}</h2><ul>${DESTINATION_ROUTES.map((item) => `<li><a href="${destinationRoutePath(item.destinationId, language)}">${esc(item.heading[language])}</a></li>`).join('')}</ul></section>`
    : '';
  const detailHub = route.page === 'alojamientos' || route.page === 'excursiones' || route.page === 'guias'
    ? (() => {
        const kind = route.page === 'alojamientos' ? 'accommodation' : route.page === 'excursiones' ? 'activity' : 'article';
        const items = DETAIL_ROUTES.filter((r) => r.kind === kind);
        const heading = language === 'en'
          ? (kind === 'accommodation' ? 'All stays in this guide' : kind === 'activity' ? 'All tours and activities in this guide' : 'All practical guides')
          : (kind === 'accommodation' ? 'Todos los alojamientos de la guía' : kind === 'activity' ? 'Todas las excursiones de la guía' : 'Todas las guías prácticas');
        return `<section><h2>${heading}</h2><ul>${items.map((item) => `<li><a href="${detailRoutePath(item.kind, item.id, language)}">${esc(item.heading[language])}</a></li>`).join('')}</ul></section>`;
      })()
    : '';
  const decisionHub = route.page === 'guias'
    ? `<section><h2>${language === 'en' ? 'Patagonia at a glance: days, season, cost' : 'La Patagonia de un vistazo: días, época y costo'}</h2><table><tbody>`
      + `<tr><th>${language === 'en' ? 'How many days' : 'Cuántos días'}</th><td>${language === 'en' ? '7 days for one area (El Calafate + El Chaltén); 14 to combine Argentine and Chilean Patagonia; 21 to add Ushuaia or the Carretera Austral.' : '7 días para una zona (El Calafate + El Chaltén); 14 para combinar Patagonia argentina y chilena; 21 para sumar Ushuaia o la Carretera Austral.'}</td></tr>`
      + `<tr><th>${language === 'en' ? 'Best time' : 'Mejor época'}</th><td>${language === 'en' ? 'October to April; November and March balance weather, light, crowds and price for trekking.' : 'De octubre a abril; noviembre y marzo equilibran clima, luz, gente y precio para trekking.'}</td></tr>`
      + `<tr><th>${language === 'en' ? 'Daily cost' : 'Costo por día'}</th><td>${language === 'en' ? 'Indicative US$50–120/day budget and US$130–250/day mid-range, excluding international flights.' : 'Orientativo: 50–120 USD/día en modo económico y 130–250 USD/día en modo medio, sin vuelo internacional.'}</td></tr>`
      + `<tr><th>${language === 'en' ? 'Classic route' : 'Ruta clásica'}</th><td>${language === 'en' ? 'El Calafate (Perito Moreno) → El Chaltén (Fitz Roy) → Torres del Paine → Ushuaia.' : 'El Calafate (Perito Moreno) → El Chaltén (Fitz Roy) → Torres del Paine → Ushuaia.'}</td></tr>`
      + `</tbody></table></section>`
    : route.page === 'antartida'
    ? `<section><h2>${language === 'en' ? 'Antarctica at a glance: how, when, how long' : 'La Antártida de un vistazo: cómo, cuándo y cuánto'}</h2><table><tbody>`
      + `<tr><th>${language === 'en' ? 'How to get there' : 'Cómo llegar'}</th><td>${language === 'en' ? 'Sail the Drake Passage from Ushuaia or fly-cruise from Punta Arenas; compare seasickness, weather risk and price per night before booking.' : 'Cruzar el pasaje de Drake desde Ushuaia o aerocrucero desde Punta Arenas; compara mareo, riesgo meteorológico y precio por noche antes de reservar.'}</td></tr>`
      + `<tr><th>${language === 'en' ? 'Season' : 'Temporada'}</th><td>${language === 'en' ? 'November to March; December–January for long light, February–March for whales.' : 'De noviembre a marzo; diciembre–enero por la luz, febrero–marzo por las ballenas.'}</td></tr>`
      + `<tr><th>${language === 'en' ? 'Combine with Patagonia' : 'Combinar con Patagonia'}</th><td>${language === 'en' ? '14, 21 or 28 days with embarkation buffers in Ushuaia; never plan a same-day connection.' : '14, 21 o 28 días con margen de embarque en Ushuaia; nunca planifiques conexión el mismo día.'}</td></tr>`
      + `</tbody></table></section>`
    : '';
  const startPlanning = route.page === 'guias' || route.page === 'inicio'
    ? `<section><h2>${language === 'en' ? 'Start planning your Patagonia trip' : 'Empieza a planificar tu viaje a la Patagonia'}</h2><ul>${guideLinks.map((item) => `<li><a href="${routePath(item.page, language)}">${esc(item.label[language])}</a></li>`).join('')}</ul></section>`
    : '';
  return `<main><h1>${esc(route.heading[language])}</h1><p>${esc(route.intro[language])}</p>${decisionHub}${startPlanning}${destinationLinks}${detailHub}${article}<img src="${OG_IMAGE_PATH}" alt="Fitz Roy, Patagonia" width="1200" height="630" /><nav aria-label="SURARIO"><ul>${nav}</ul></nav><p><a href="${routePath(route.page, other)}" hreflang="${other}">${other === 'en' ? 'English version' : 'Versión en español'}</a></p></main>`;
}

function render(template: string, route: SeoRoute, language: Language): string {
  let html = template;
  // Quita title/description/OG/Twitter/JSON-LD genéricos de la plantilla;
  // se sustituyen por los específicos de cada ruta.
  html = html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/i, '')
    .replace(/<meta\s+name="robots"[^>]*>/i, '')
    .replace(/<link\s+rel="canonical"[^>]*>/i, '')
    .replace(/<meta\s+property="og:[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^>]*>/gi, '')
    .replace(/<!-- JSON-LD[\s\S]*?-->/i, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, '');
  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${language}"`);
  html = html.replace('</head>', `    ${headTags(route, language)}\n  </head>`);
  html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root">${staticBody(route, language)}</div>`);
  return html;
}

function destinationHeadTags(route: DestinationSeoRoute, language: Language): string {
  const dest = DESTINATIONS.find((d) => d.id === route.destinationId)!;
  const canonical = absolute(destinationRoutePath(route.destinationId, language));
  const title = route.title[language];
  const description = route.description[language];
  const ogImage = absolute(dest.image);
  const locale = language === 'es' ? 'es_ES' : 'en_US';
  const graph: Record<string, unknown>[] = [
    { '@type': 'WebSite', name: 'SURARIO', url: absolute(routePath('inicio', language)), inLanguage: ['es', 'en'], sameAs: ['https://www.instagram.com/surairo.travel/', 'https://www.pinterest.com/surairopatagonia/'] },
    {
      '@type': 'TouristDestination', name: dest.name, description, url: canonical, inLanguage: language,
      image: ogImage,
      geo: { '@type': 'GeoCoordinates', latitude: dest.coordinates.lat, longitude: dest.coordinates.lng },
      address: { '@type': 'PostalAddress', addressRegion: dest.region, addressCountry: dest.country === 'Chile' ? 'CL' : 'AR' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SURARIO', item: absolute(routePath('inicio', language)) },
        { '@type': 'ListItem', position: 2, name: language === 'en' ? 'Patagonia destinations' : 'Destinos de la Patagonia', item: absolute(routePath('destinos', language)) },
        { '@type': 'ListItem', position: 3, name: dest.name, item: canonical },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: language === 'en' ? `What is the best time to visit ${(dest.nameEn ?? dest.name).split(' & ')[0]}?` : `¿Cuál es la mejor época para visitar ${dest.name.split(' & ')[0]}?`,
          acceptedAnswer: { '@type': 'Answer', text: language === 'en' ? (dest.bestSeasonEn ?? seasonEn(dest.bestSeason)) : dest.bestSeason },
        },
        {
          '@type': 'Question',
          name: language === 'en' ? `How many days do you need in ${(dest.nameEn ?? dest.name).split(' & ')[0]}?` : `¿Cuántos días dedicarle a ${dest.name.split(' & ')[0]}?`,
          acceptedAnswer: { '@type': 'Answer', text: language === 'en' ? `Allow about ${dest.recommendedDays} day${dest.recommendedDays === 1 ? '' : 's'}.` : `Dedícale unos ${dest.recommendedDays} día${dest.recommendedDays === 1 ? '' : 's'}.` },
        },
      ],
    },
  ];
  const jsonLd = { '@context': 'https://schema.org', '@graph': graph };
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<link rel="alternate" hreflang="es" href="${absolute(destinationRoutePath(route.destinationId, 'es'))}" />`,
    `<link rel="alternate" hreflang="en" href="${absolute(destinationRoutePath(route.destinationId, 'en'))}" />`,
    `<link rel="alternate" hreflang="x-default" href="${absolute(destinationRoutePath(route.destinationId, 'es'))}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="SURARIO" />`,
    `<meta property="og:locale" content="${locale}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:alt" content="${esc(dest.name)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  ].join('\n    ');
}

function destinationStaticBody(route: DestinationSeoRoute, language: Language): string {
  const dest = DESTINATIONS.find((d) => d.id === route.destinationId)!;
  const other: Language = language === 'es' ? 'en' : 'es';
  const nearby = DESTINATIONS.filter((d) => d.zone === dest.zone && d.id !== dest.id).slice(0, 6);
  const highlights = language === 'en' && dest.highlightsEn?.length ? dest.highlightsEn : dest.highlights;
  const overview = language === 'en' ? (dest.fullOverviewEn ?? route.intro.en) : dest.fullOverview;
  const labels = language === 'en'
    ? { what: 'What to see', season: 'Best time to visit', how: 'How to get there', days: 'Recommended days', weather: 'Weather', nearby: 'Nearby destinations', hub: 'All Patagonia destinations', plan: 'Plan the trip' }
    : { what: 'Qué ver', season: 'Mejor época', how: 'Cómo llegar', days: 'Días recomendados', weather: 'Clima', nearby: 'Destinos cercanos', hub: 'Todos los destinos de la Patagonia', plan: 'Planifica el viaje' };
  return `<main><h1>${esc(route.heading[language])}</h1><p>${esc(route.intro[language])}</p>`
    + `<img src="${esc(dest.image)}" alt="${esc(dest.name)}" width="1200" height="630" />`
    + `<p>${esc(overview)}</p>`
    + `<section><h2>${labels.what}</h2><ul>${highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></section>`
    + `<section><h2>${labels.season}</h2><p>${esc(language === 'en' ? (dest.bestSeasonEn ?? seasonEn(dest.bestSeason)) : dest.bestSeason)}</p>`
    + `<h2>${labels.how}</h2><p>${esc(language === 'en' ? (dest.howToGetThereEn ?? dest.howToGetThere) : dest.howToGetThere)}</p>`
    + `<h2>${labels.days}</h2><p>${dest.recommendedDays}</p>`
    + `<h2>${labels.weather}</h2><p>${esc(language === 'en' ? (dest.weatherEn ?? dest.weather) : dest.weather)}</p></section>`
    + (['el-calafate','el-chalten','torres-del-paine','ushuaia','puerto-natales'].includes(dest.id)
      ? `<section><h2>${language === 'en' ? 'How it fits your route' : 'Cómo encaja en tu ruta'}</h2><p>${language === 'en'
        ? `Give ${dest.nameEn ?? dest.name} about ${dest.recommendedDays} day${dest.recommendedDays === 1 ? '' : 's'} and pair it with the neighbouring stops below instead of backtracking: the classic southern route runs El Calafate → El Chaltén → Puerto Natales → Torres del Paine → Ushuaia, with weather buffers between each leg.`
        : `Dedica a ${dest.name} unos ${dest.recommendedDays} días y enlázalo con las paradas vecinas sin retroceder: la ruta clásica austral va El Calafate → El Chaltén → Puerto Natales → Torres del Paine → Ushuaia, con margen meteorológico entre etapas.`}</p></section>`
      : '')
    + `<nav aria-label="${labels.nearby}"><h2>${labels.nearby}</h2><ul>${nearby.map((d) => `<li><a href="${destinationRoutePath(d.id, language)}">${esc(d.name)}</a></li>`).join('')}</ul></nav>`
    + (() => {
        const stays = ACCOMMODATIONS.filter((a) => a.destinationId === dest.id);
        const tours = ACTIVITIES.filter((a) => a.destinationId === dest.id);
        if (!stays.length && !tours.length) return '';
        const h = language === 'en' ? 'Where to stay and what to do here' : 'Dónde dormir y qué hacer aquí';
        return `<nav aria-label="${h}"><h2>${h}</h2><ul>${stays.map((a) => `<li><a href="${detailRoutePath('accommodation', a.id, language)}">${esc(language === 'en' ? (a.nameEn ?? a.name) : a.name)}</a></li>`).join('')}${tours.map((a) => `<li><a href="${detailRoutePath('activity', a.id, language)}">${esc(language === 'en' ? (a.titleEn ?? a.title) : a.title)}</a></li>`).join('')}</ul></nav>`;
      })()
    + `<nav aria-label="${labels.plan}"><ul>`
    + `<li><a href="${routePath('destinos', language)}">${labels.hub}</a></li>`
    + `<li><a href="${routePath('itinerarios', language)}">${language === 'en' ? 'Patagonia itineraries for 7, 14 and 21 days' : 'Itinerarios por la Patagonia de 7, 14 y 21 días'}</a></li>`
    + `<li><a href="${routePath('guia-mejor-epoca-patagonia', language)}">${language === 'en' ? 'Best time to visit Patagonia, month by month' : 'Mejor época para viajar a la Patagonia, mes a mes'}</a></li>`
    + `<li><a href="${routePath('guia-costo-patagonia', language)}">${language === 'en' ? 'How much a Patagonia trip costs' : 'Cuánto cuesta viajar a la Patagonia'}</a></li>`
    + `</ul></nav>`
    + `<p><a href="${destinationRoutePath(route.destinationId, other)}" hreflang="${other}">${other === 'en' ? 'English version' : 'Versión en español'}</a></p></main>`;
}

function renderDestination(template: string, route: DestinationSeoRoute, language: Language): string {
  let html = template;
  html = html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/i, '')
    .replace(/<meta\s+name="robots"[^>]*>/i, '')
    .replace(/<link\s+rel="canonical"[^>]*>/i, '')
    .replace(/<meta\s+property="og:[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^>]*>/gi, '')
    .replace(/<!-- JSON-LD[\s\S]*?-->/i, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, '');
  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${language}"`);
  html = html.replace('</head>', `    ${destinationHeadTags(route, language)}\n  </head>`);
  html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root">${destinationStaticBody(route, language)}</div>`);
  return html;
}


function stripTemplate(template: string, language: Language, head: string, body: string): string {
  let html = template;
  html = html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/i, '')
    .replace(/<meta\s+name="robots"[^>]*>/i, '')
    .replace(/<link\s+rel="canonical"[^>]*>/i, '')
    .replace(/<meta\s+property="og:[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^>]*>/gi, '')
    .replace(/<!-- JSON-LD[\s\S]*?-->/i, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, '');
  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${language}"`);
  html = html.replace('</head>', `    ${head}\n  </head>`);
  html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root">${body}</div>`);
  return html;
}

function detailHeadTags(route: DetailSeoRoute, language: Language): string {
  const canonical = absolute(detailRoutePath(route.kind, route.id, language));
  const title = route.title[language];
  const description = route.description[language];
  const ogImage = absolute(route.image);
  const locale = language === 'es' ? 'es_ES' : 'en_US';
  const hubPage = route.kind === 'accommodation' ? 'alojamientos' : route.kind === 'activity' ? 'excursiones' : 'guias';
  const hubName = language === 'en'
    ? (route.kind === 'accommodation' ? 'Where to stay in Patagonia' : route.kind === 'activity' ? 'Patagonia tours and activities' : 'Patagonia travel guide')
    : (route.kind === 'accommodation' ? 'Dónde dormir en la Patagonia' : route.kind === 'activity' ? 'Excursiones en la Patagonia' : 'Guía de viaje de la Patagonia');
  const acc = route.kind === 'accommodation' ? ACCOMMODATIONS.find((a) => a.id === route.id) : undefined;
  const act = route.kind === 'activity' ? ACTIVITIES.find((a) => a.id === route.id) : undefined;
  const art = route.kind === 'article' ? ARTICLES.find((a) => a.id === route.id) : undefined;
  const destId = acc?.destinationId ?? act?.destinationId;
  const dest = destId ? DESTINATIONS.find((d) => d.id === destId) : undefined;
  const graph: Record<string, unknown>[] = [
    { '@type': 'WebSite', name: 'SURARIO', url: absolute(routePath('inicio', language)), inLanguage: ['es', 'en'], sameAs: ['https://www.instagram.com/surairo.travel/', 'https://www.pinterest.com/surairopatagonia/'] },
    {
      '@type': route.kind === 'article' ? 'Article' : 'WebPage',
      name: title, headline: route.heading[language], description, url: canonical, inLanguage: language,
      image: ogImage,
      ...(art ? { author: { '@type': 'Person', name: art.author } } : {}),
      isPartOf: { '@type': 'WebSite', name: 'SURARIO', url: SITE_URL },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SURARIO', item: absolute(routePath('inicio', language)) },
        { '@type': 'ListItem', position: 2, name: hubName, item: absolute(routePath(hubPage, language)) },
        { '@type': 'ListItem', position: 3, name: route.heading[language], item: canonical },
      ],
    },
  ];
  const faqs: { q: string; a: string }[] = [];
  if (acc && dest) {
    faqs.push({
      q: language === 'en' ? `Is ${acc.nameEn ?? acc.name} bookable on SURARIO?` : `¿Se puede reservar ${acc.name} en SURARIO?`,
      a: language === 'en'
        ? 'No. This is an editorial demo listing to show the type of stay to look for; it is not a bookable offer or real-time availability. Indicative rate: ' + acc.indicativePrice.replace('/ noche', '/ night') + ' (estimate).'
        : 'No. Es una ficha editorial de demostración para mostrar el tipo de alojamiento a buscar; no es una oferta reservable ni disponibilidad en tiempo real. Tarifa orientativa: ' + acc.indicativePrice + ' (estimación).',
    });
    faqs.push({
      q: language === 'en' ? `Where is it and what destination does it serve?` : `¿Dónde está y qué destino sirve?`,
      a: `${language === 'en' ? (acc.locationEn ?? acc.location) : acc.location}. ${language === 'en' ? 'Base for' : 'Base para'} ${dest.name}.`,
    });
  }
  if (act && dest) {
    faqs.push({
      q: language === 'en' ? `How long does it take and when is the best season?` : `¿Cuánto dura y cuál es la mejor época?`,
      a: language === 'en'
        ? `Duration: ${act.durationEn ?? act.duration}. Best season: ${act.bestSeasonEn ?? act.bestSeason}. Difficulty: ${({ Baja:'Easy', Moderada:'Moderate', Exigente:'Demanding', 'Muy Exigente':'Very demanding' } as Record<string,string>)[act.difficulty] ?? act.difficulty}.`
        : `Duración: ${act.duration}. Mejor época: ${act.bestSeason}. Dificultad: ${act.difficulty}.`,
    });
    faqs.push({
      q: language === 'en' ? `Can I book this tour on SURARIO?` : `¿Puedo reservar esta excursión en SURARIO?`,
      a: language === 'en'
        ? 'No. This is an editorial demo listing; it is not a bookable offer or real-time availability. Indicative price: ' + (act.indicativePriceEn ?? act.indicativePrice) + ' (estimate).'
        : 'No. Es una ficha editorial de demostración; no es una oferta reservable ni disponibilidad en tiempo real. Precio orientativo: ' + act.indicativePrice + ' (estimación).',
    });
  }
  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  const jsonLd = { '@context': 'https://schema.org', '@graph': graph };
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="${route.kind === 'article' ? 'index, follow' : 'noindex, follow'}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<link rel="alternate" hreflang="es" href="${absolute(detailRoutePath(route.kind, route.id, 'es'))}" />`,
    `<link rel="alternate" hreflang="en" href="${absolute(detailRoutePath(route.kind, route.id, 'en'))}" />`,
    `<link rel="alternate" hreflang="x-default" href="${absolute(detailRoutePath(route.kind, route.id, 'es'))}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="SURARIO" />`,
    `<meta property="og:locale" content="${locale}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  ].join('\n    ');
}

function detailStaticBody(route: DetailSeoRoute, language: Language): string {
  const other: Language = language === 'es' ? 'en' : 'es';
  const hubPage = route.kind === 'accommodation' ? 'alojamientos' : route.kind === 'activity' ? 'excursiones' : 'guias';
  const acc = route.kind === 'accommodation' ? ACCOMMODATIONS.find((a) => a.id === route.id) : undefined;
  const act = route.kind === 'activity' ? ACTIVITIES.find((a) => a.id === route.id) : undefined;
  const art = route.kind === 'article' ? ARTICLES.find((a) => a.id === route.id) : undefined;
  const destId = acc?.destinationId ?? act?.destinationId;
  const dest = destId ? DESTINATIONS.find((d) => d.id === destId) : undefined;
  const demo = (acc || act)
    ? `<p><strong>${language === 'en' ? 'Editorial demo listing — not a bookable offer or real-time availability.' : 'Ficha editorial de demostración — no es una oferta reservable ni disponibilidad en tiempo real.'}</strong> ${esc(language === 'en' ? ((acc?.demoNoteEn ?? act?.demoNoteEn) ?? '') : ((acc?.demoNote ?? act?.demoNote) ?? ''))}</p>`
    : '';
  let facts = '';
  if (acc) {
    const amenities = language === 'en' ? (acc.amenitiesEn ?? acc.amenities) : acc.amenities;
    facts = `<section><h2>${language === 'en' ? 'What it offers' : 'Qué ofrece'}</h2><ul>${amenities.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>`
      + `<p>${language === 'en' ? 'Type' : 'Tipo'}: ${esc(language === 'en' ? (acc.typeLabelEn ?? acc.typeLabel) : acc.typeLabel)} · ${language === 'en' ? 'Indicative rate (estimate)' : 'Tarifa orientativa (estimación)'}: ${esc(language === 'en' ? acc.indicativePrice.replace('/ noche', '/ night').replace('(pensión completa)', '(full board)').replace('/ cama o habitación compartida', '/ bed or shared room') : acc.indicativePrice)}</p>`
      + `<p>${language === 'en' ? 'Location' : 'Ubicación'}: ${esc(language === 'en' ? (acc.locationEn ?? acc.location) : acc.location)}</p></section>`;
  }
  if (act) {
    const included = language === 'en' ? (act.includedEn ?? act.included) : act.included;
    const bring = language === 'en' ? (act.whatToBringEn ?? act.whatToBring) : act.whatToBring;
    facts = `<section><h2>${language === 'en' ? 'Practical details' : 'Datos prácticos'}</h2>`
      + `<p>${language === 'en' ? 'Duration' : 'Duración'}: ${esc(language === 'en' ? (act.durationEn ?? act.duration) : act.duration)} · ${language === 'en' ? 'Difficulty' : 'Dificultad'}: ${esc(language === 'en' ? (({ Baja:'Easy', Moderada:'Moderate', Exigente:'Demanding', 'Muy Exigente':'Very demanding' } as Record<string,string>)[act.difficulty] ?? act.difficulty) : act.difficulty)} · ${language === 'en' ? 'Best season' : 'Mejor época'}: ${esc(language === 'en' ? (act.bestSeasonEn ?? act.bestSeason) : act.bestSeason)} · ${language === 'en' ? 'Indicative price (estimate)' : 'Precio orientativo (estimación)'}: ${esc(language === 'en' ? (act.indicativePriceEn ?? act.indicativePrice) : act.indicativePrice)}</p>`
      + `<h2>${language === 'en' ? 'What is included' : 'Qué incluye'}</h2><ul>${included.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`
      + `<h2>${language === 'en' ? 'What to bring' : 'Qué llevar'}</h2><ul>${bring.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></section>`;
  }
  if (art) {
    const content = language === 'en' ? (art.contentEn ?? art.content) : art.content;
    const tips = language === 'en' ? (art.keyTipsEn ?? art.keyTips) : art.keyTips;
    facts = `<p>${esc(art.author)} · ${esc(language === 'en' ? (art.authorRoleEn ?? art.authorRole) : art.authorRole)} · ${esc(language === 'en' ? (art.readTimeEn ?? art.readTime) : art.readTime)}</p>`
      + content.map((para) => `<p>${esc(para)}</p>`).join('')
      + `<section><h2>${language === 'en' ? 'Key tips' : 'Consejos clave'}</h2><ul>${tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></section>`;
  }
  const related = DETAIL_ROUTES.filter((r) => r.kind === route.kind && r.id !== route.id).slice(0, 5);
  const nextSteps = `<nav aria-label="${language === 'en' ? 'Next steps' : 'Siguientes pasos'}"><h2>${language === 'en' ? 'Next steps' : 'Siguientes pasos'}</h2><ul>`
    + (dest ? `<li><a href="${destinationRoutePath(dest.id, language)}">${esc(language === 'en' ? `${dest.nameEn ?? dest.name}: what to see and how to get there` : `${dest.name}: qué ver y cómo llegar`)}</a></li>` : '')
    + `<li><a href="${routePath(hubPage, language)}">${language === 'en' ? 'See all options in this section' : 'Ver todas las opciones de esta sección'}</a></li>`
    + `<li><a href="${routePath('itinerarios', language)}">${language === 'en' ? 'Patagonia itineraries for 7, 14 and 21 days' : 'Itinerarios por la Patagonia de 7, 14 y 21 días'}</a></li>`
    + `<li><a href="${routePath('guia-costo-patagonia', language)}">${language === 'en' ? 'How much a Patagonia trip costs' : 'Cuánto cuesta viajar a la Patagonia'}</a></li>`
    + related.map((r) => `<li><a href="${detailRoutePath(r.kind, r.id, language)}">${esc(r.heading[language])}</a></li>`).join('')
    + `</ul></nav>`;
  return `<main><h1>${esc(route.heading[language])}</h1>${demo}<p>${esc(route.intro[language])}</p>`
    + `<img src="${esc(route.image)}" alt="${esc(route.heading[language])}" width="1200" height="630" />`
    + `${facts}${nextSteps}`
    + `<p><a href="${detailRoutePath(route.kind, route.id, other)}" hreflang="${other}">${other === 'en' ? 'English version' : 'Versión en español'}</a></p></main>`;
}


async function main(): Promise<void> {
  const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
  const today = new Date().toISOString().slice(0, 10);
  const sitemapUrls: string[] = [];

  for (const route of SEO_ROUTES) {
    for (const language of LANGUAGES) {
      const pathname = routePath(route.page, language);
      const outDir = path.join(distDir, pathname);
      await mkdir(outDir, { recursive: true });
      await writeFile(path.join(outDir, 'index.html'), render(template, route, language), 'utf8');
      sitemapUrls.push(
        [
          '  <url>',
          `    <loc>${absolute(pathname)}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="es" href="${absolute(routePath(route.page, 'es'))}" />`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${absolute(routePath(route.page, 'en'))}" />`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(routePath(route.page, 'es'))}" />`,
          `    <lastmod>${today}</lastmod>`,
          `    <changefreq>${route.priority >= 0.8 ? 'weekly' : 'monthly'}</changefreq>`,
          `    <priority>${route.priority.toFixed(1)}</priority>`,
          '  </url>',
        ].join('\n'),
      );
    }
  }

  for (const route of DESTINATION_ROUTES) {
    for (const language of LANGUAGES) {
      const pathname = destinationRoutePath(route.destinationId, language);
      const outDir = path.join(distDir, pathname);
      await mkdir(outDir, { recursive: true });
      await writeFile(path.join(outDir, 'index.html'), renderDestination(template, route, language), 'utf8');
      sitemapUrls.push(
        [
          '  <url>',
          `    <loc>${absolute(pathname)}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="es" href="${absolute(destinationRoutePath(route.destinationId, 'es'))}" />`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${absolute(destinationRoutePath(route.destinationId, 'en'))}" />`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(destinationRoutePath(route.destinationId, 'es'))}" />`,
          `    <lastmod>${today}</lastmod>`,
          '    <changefreq>monthly</changefreq>',
          `    <priority>${route.priority.toFixed(2)}</priority>`,
          '  </url>',
        ].join('\n'),
      );
    }
  }

  for (const route of DETAIL_ROUTES) {
    for (const language of LANGUAGES) {
      const pathname = detailRoutePath(route.kind, route.id, language);
      const outDir = path.join(distDir, pathname);
      await mkdir(outDir, { recursive: true });
      await writeFile(path.join(outDir, 'index.html'), stripTemplate(template, language, detailHeadTags(route, language), detailStaticBody(route, language)), 'utf8');
      if (route.kind !== 'article') continue; // demo listings: noindex, out of sitemap
      sitemapUrls.push(
        [
          '  <url>',
          `    <loc>${absolute(pathname)}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="es" href="${absolute(detailRoutePath(route.kind, route.id, 'es'))}" />`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${absolute(detailRoutePath(route.kind, route.id, 'en'))}" />`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(detailRoutePath(route.kind, route.id, 'es'))}" />`,
          `    <lastmod>${today}</lastmod>`,
          '    <changefreq>monthly</changefreq>',
          `    <priority>${route.priority.toFixed(2)}</priority>`,
          '  </url>',
        ].join('\n'),
      );
    }
  }

  // Raíz: versión española (x-default). Vercel redirige / a /es o /en
  // según Accept-Language; este HTML es el respaldo si no hay redirección.
  await writeFile(path.join(distDir, 'index.html'), render(template, SEO_ROUTES[0], 'es'), 'utf8');

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...sitemapUrls,
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');

  const robots = [
    '# robots.txt para SURARIO - Guía de viajes por la Patagonia y la Antártida',
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    '',
    `Sitemap: ${absolute('/sitemap.xml')}`,
    '',
  ].join('\n');
  await writeFile(path.join(distDir, 'robots.txt'), robots, 'utf8');

  console.log(`[prerender] SITE_URL=${SITE_URL}`);
  console.log(`[prerender] ${(SEO_ROUTES.length + DESTINATION_ROUTES.length + DETAIL_ROUTES.length) * LANGUAGES.length} rutas prerenderizadas (es/en) + raíz, sitemap.xml y robots.txt generados.`);
}

main().catch((error) => {
  console.error('[prerender] Error:', error);
  process.exit(1);
});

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
import { SEO_ROUTES, routePath, type SeoRoute } from '../src/seo/routes';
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
  const startPlanning = route.page === 'guias' || route.page === 'inicio'
    ? `<section><h2>${language === 'en' ? 'Start planning your Patagonia trip' : 'Empieza a planificar tu viaje a la Patagonia'}</h2><ul>${guideLinks.map((item) => `<li><a href="${routePath(item.page, language)}">${esc(item.label[language])}</a></li>`).join('')}</ul></section>`
    : '';
  return `<main><h1>${esc(route.heading[language])}</h1><p>${esc(route.intro[language])}</p>${startPlanning}${article}<img src="${OG_IMAGE_PATH}" alt="Fitz Roy, Patagonia" width="1200" height="630" /><nav aria-label="SURARIO"><ul>${nav}</ul></nav><p><a href="${routePath(route.page, other)}" hreflang="${other}">${other === 'en' ? 'English version' : 'Versión en español'}</a></p></main>`;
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
  console.log(`[prerender] ${SEO_ROUTES.length * LANGUAGES.length} rutas prerenderizadas (es/en) + raíz, sitemap.xml y robots.txt generados.`);
}

main().catch((error) => {
  console.error('[prerender] Error:', error);
  process.exit(1);
});

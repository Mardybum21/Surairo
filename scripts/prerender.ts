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
import { DESTINATION_GUIDES } from '../src/data/platformGuides';
import { AFFILIATE_SLOTS } from '../src/data/affiliateSlots';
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
  const antarctica = ANTARCTICA_PAGES.find((item) => item.page === route.page);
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
  if (route.page.startsWith('antartida') && route.page !== 'antartida') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SURARIO', item: absolute(routePath('inicio', language)) },
        { '@type': 'ListItem', position: 2, name: language === 'en' ? 'Antarctica' : 'Antártida', item: absolute(routePath('antartida', language)) },
        { '@type': 'ListItem', position: 3, name: title, item: canonical },
      ],
    });
  }
  const guide = DESTINATION_GUIDES.find((item) => `destino-guia:${item.id}` === route.page);
  if (guide) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SURARIO', item: absolute(routePath('inicio', language)) },
        { '@type': 'ListItem', position: 2, name: language === 'en' ? 'Destinations' : 'Destinos', item: absolute(routePath('destinos', language)) },
        { '@type': 'ListItem', position: 3, name: guide.name[language], item: canonical },
      ],
    });
    graph.push({
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question[language],
        acceptedAnswer: { '@type': 'Answer', text: faq.answer[language] },
      })),
    });
  }
  if (['reservas', 'material-equipaje', 'planificador'].includes(route.page)) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SURARIO', item: absolute(routePath('inicio', language)) },
        { '@type': 'ListItem', position: 2, name: route.heading[language], item: canonical },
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
  const antarctica = ANTARCTICA_PAGES.find((item) => item.page === route.page);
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
    article = `${updated}<p>${esc(antarctica.intro[language])}</p>${sections}${table}${faqs}`;
  }
  const guide = DESTINATION_GUIDES.find((item) => `destino-guia:${item.id}` === route.page);
  if (guide) {
    const list = (title: string, items: string[]) =>
      `<section><h2>${esc(title)}</h2><ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></section>`;
    const es = language === 'es';
    article = `<p>${esc(guide.intro[language])}</p>`
      + list(es ? 'Información útil' : 'Useful information', guide.info[language])
      + list(es ? 'Excursiones y tours con guía' : 'Guided tours and excursions', guide.tours[language])
      + list(es ? 'Hoteles, cabañas y lodges: dónde dormir' : 'Hotels, cabins and lodges: where to stay', guide.stay[language])
      + list(es ? 'Restaurantes y dónde comer' : 'Restaurants and where to eat', guide.food[language])
      + list(es ? 'Transporte, balsas y transbordadores' : 'Transport, ferries and crossings', guide.transport[language])
      + list(es ? 'Material y equipamiento recomendado' : 'Recommended gear and equipment', guide.gear[language])
      + `<section><h2>${es ? 'Preguntas frecuentes' : 'Frequently asked questions'}</h2>${guide.faqs.map((faq) => `<h3>${esc(faq.question[language])}</h3><p>${esc(faq.answer[language])}</p>`).join('')}</section>`
      + `<nav aria-label="${es ? 'Destinos relacionados' : 'Related destinations'}"><ul>${guide.related.map((id) => {
          const rel = DESTINATION_GUIDES.find((item) => item.id === id);
          return rel ? `<li><a href="${routePath(`destino-guia:${id}` as never, language)}">${esc(rel.name[language])}</a></li>` : '';
        }).join('')}</ul></nav>`;
  } else if (['reservas', 'material-equipaje', 'planificador'].includes(route.page)) {
    const slots = AFFILIATE_SLOTS.map((slot) =>
      `<li><strong>${esc(slot.label[language])}</strong>: ${esc(slot.purpose[language])} (${language === 'es' ? 'pendiente de activación; la reserva se cierra en el proveedor' : 'pending activation; booking closes with the provider'})</li>`).join('');
    const dests = DESTINATION_GUIDES.map((item) =>
      `<li><a href="${routePath(`destino-guia:${item.id}` as never, language)}">${esc(item.name[language])}</a></li>`).join('');
    article = `<p>${esc(route.intro[language])}</p>`
      + `<section><h2>${language === 'es' ? 'Servicios de reserva y compra' : 'Booking and shopping services'}</h2><ul>${slots}</ul></section>`
      + `<section><h2>${language === 'es' ? 'Guías completas por destino' : 'Complete guides by destination'}</h2><ul>${dests}</ul></section>`;
  }
  return `<main><h1>${esc(route.heading[language])}</h1><p>${esc(route.intro[language])}</p>${article}<img src="${OG_IMAGE_PATH}" alt="Fitz Roy, Patagonia" width="1200" height="630" /><nav aria-label="SURARIO"><ul>${nav}</ul></nav><p><a href="${routePath(route.page, other)}" hreflang="${other}">${other === 'en' ? 'English version' : 'Versión en español'}</a></p></main>`;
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

# SURARIO — Patagonia + Antártida

Guía editorial de viajes por la Patagonia argentina y chilena y la Antártida (destinos,
alojamientos, excursiones, itinerarios y guías), en español e inglés.
React 19 + TypeScript + Vite + Tailwind CSS, con Firebase/Firestore para
contenido en vivo y panel de administración, desplegable en Vercel.

## ⚠️ Antes de publicar: cosas que debe confirmar Joan

Estas tres cosas **no se pueden hacer sin Joan** (requieren sus cuentas /
decisión) y condicionan el SEO:

1. **Dominio real de producción.** Todo el SEO (canonical, hreflang,
   OpenGraph, `sitemap.xml`, `robots.txt`) se genera con la variable
   `SITE_URL`, cuyo valor por defecto es **`https://surario.com`**
   (inferido de `privacidad@surario.com`, **no confirmado**).
   Si el dominio final es otro, hay que definir `SITE_URL` en Vercel
   **antes** del despliegue de producción y volver a desplegar.
2. **Aprobación para hacer push a GitHub y desplegar en Vercel.**
   Los cambios de producción/SEO están preparados en local, sin commit.
3. **Google Search Console y Bing Webmaster Tools** (verificación de la
   propiedad y envío del sitemap, pasos abajo). Sin esto, Google tardará
   mucho más en descubrir e indexar el sitio.

## Desarrollo local

Requisitos: [Bun](https://bun.sh) (hay `bun.lock`) o Node 20+.

```bash
bun install
bun run dev        # http://localhost:3000
bun run lint       # tsc --noEmit
bun run build      # vite build + prerender SEO (scripts/prerender.ts)
bun run preview    # sirve dist/ en local
```

## Variables de entorno

Ver `.env.example`. Resumen:

| Variable | Para qué | Obligatoria |
|---|---|---|
| `SITE_URL` | Dominio público sin barra final, usado en el prerender SEO. Por defecto `https://surario.com` (pendiente de confirmar). También se acepta `VITE_SITE_URL`. | Recomendada en Vercel |
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`, `VITE_FIREBASE_FIRESTORE_DATABASE_ID` | Configuración de Firebase. Si no se definen, se usa `firebase-applet-config.json`. | No |
| `VITE_SURARIO_ADMIN_EMAIL` | Correo del administrador del panel `/admin`. Debe coincidir con `firestore.rules`. | No |

Google Analytics 4 ya está integrado en el código con gestión de
consentimiento (measurement ID `G-QBTNLVKTGJ`); no necesita variable.

## Rutas y SEO

La app tiene URLs reales por idioma y sección, definidas en
`src/seo/routes.ts` (única fuente de verdad para routing y SEO):

- `/es`, `/en` — inicio (la raíz `/` redirige según `Accept-Language`)
- `/es/destinos`, `/en/destinations`
- `/es/mapa`, `/en/map`
- `/es/alojamientos`, `/en/accommodations`
- `/es/excursiones`, `/en/tours`
- `/es/itinerarios`, `/en/itineraries`
- `/es/guias`, `/en/guides`
- `/es/proveedores`, `/en/providers`
- `/es/contacto`, `/en/contact`
- Páginas legales en ambos idiomas (`politica-privacidad`/`privacy-policy`, etc.)
- `/admin` — panel de administración (`noindex`, excluido en robots.txt)

`bun run build` ejecuta `scripts/prerender.ts`, que genera para cada ruta
un HTML estático en `dist/` con title, description, canonical, hreflang
(`es`/`en`/`x-default`), OpenGraph/Twitter Card con imagen, JSON-LD y
contenido visible para crawlers (h1, texto y enlaces internos) que React
reemplaza al montar. También genera `dist/sitemap.xml` (URLs absolutas con
alternates hreflang) y `dist/robots.txt` (`Disallow: /admin`, sitemap
absoluto).

## Despliegue en Vercel (cuando Joan lo apruebe)

1. Confirmar el dominio final y, si no es `surario.com`, preparar su valor
   para `SITE_URL`.
2. Hacer commit y push de los cambios a `Mardybum21/Surairo` (rama `main`).
3. En [vercel.com](https://vercel.com) → **Add New → Project** → importar
   el repositorio `Surairo`. Vercel detecta Vite; `vercel.json` ya fija
   `buildCommand: bun run build` y `outputDirectory: dist`.
   - Si el proyecto ya existe en Vercel, basta con que el push a `main`
     dispare el despliegue automático.
4. **Settings → Environment Variables**: añadir `SITE_URL` con el dominio
   final (p. ej. `https://surario.com`) para Production (y Preview si se
   quiere). Añadir también las `VITE_FIREBASE_*` si se quiere dejar de
   depender de `firebase-applet-config.json`.
5. **Settings → Domains**: añadir el dominio y seguir las instrucciones de
   DNS de Vercel (registro A/CNAME en el registrador). Esperar a que el
   certificado HTTPS esté activo.
6. Desplegar (Deployments → Redeploy si se cambió `SITE_URL` después) y
   comprobar en producción: `/`, `/es`, `/en`, una sección,
   `/sitemap.xml` y `/robots.txt` devuelven 200 con el dominio correcto
   en canonical y sitemap.

## SEO post-lanzamiento (con la cuenta de Joan)

1. **Google Search Console** — https://search.google.com/search-console
   - Añadir propiedad de tipo **Dominio** (recomendado) y verificar con el
     registro TXT que indique Google en el DNS del dominio; o propiedad
     **Prefijo de URL** verificando con la etiqueta HTML (habría que
     pegarla en `index.html` y redesplegar).
   - **Sitemaps** → enviar `sitemap.xml`.
   - **Inspección de URLs** → probar `https://<dominio>/es` y solicitar
     indexación de las páginas principales.
   - Revisar a los pocos días el informe de **Páginas** (indexadas vs.
     excluidas) y **Rendimiento**.
2. **Bing Webmaster Tools** — https://www.bing.com/webmasters
   - Importar la propiedad desde Google Search Console (lo más rápido) o
     verificar manualmente, y enviar el mismo sitemap.
3. **Google Analytics**: comprobar en GA4 (tiempo real) que las visitas de
   producción se registran con el consentimiento aceptado.
4. Opcional pero útil: crear/completar perfiles sociales con enlace al
   dominio, y conseguir los primeros enlaces externos (partners,
   proveedores listados) para acelerar el descubrimiento.

> Nota: indexar no es instantáneo. Con sitemap enviado, Google suele
> descubrir el sitio en días; posicionar para búsquedas competitivas de
> Patagonia requiere además contenido y enlaces de forma continuada.

## Estructura

- `src/App.tsx` — shell, routing por URL, carga diferida de vistas
- `src/seo/routes.ts` — rutas públicas + metadatos SEO es/en
- `scripts/prerender.ts` — prerender estático, sitemap y robots
- `src/components/views/` — vistas por sección
- `src/components/admin/` — panel de administración (`/admin`)
- `src/data/patagoniaData.ts` — contenido editorial base
- `src/services/` — Firebase, datos en vivo, analítica, clima
- `vercel.json` — redirects, rewrites y cabeceras de producción

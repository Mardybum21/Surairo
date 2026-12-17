import React, { useMemo, useState } from 'react';
import type { Language, PageId } from '../../types';
import { DESTINATION_GUIDES } from '../../data/platformGuides';
import {
  MARKETPLACE_CATEGORIES, MARKETPLACE_INBOX, MARKETPLACE_LISTINGS,
  marketplaceListing, type MarketplaceCategory, type MarketplaceListing,
} from '../../data/marketplace';
import { ArrowRight, CheckCircle2, MapPin, Search, Star } from 'lucide-react';

interface Props { page: PageId; language: Language; onNavigate: (page: PageId) => void; }
const tx = (language: Language, es: string, en: string) => (language === 'en' ? en : es);
const destName = (id: string, language: Language) =>
  DESTINATION_GUIDES.find((g) => g.id === id)?.name[language] ?? id;

const DemoBadge: React.FC<{ language: Language }> = ({ language }) => (
  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">
    {tx(language, 'Ejemplo demo', 'Demo sample')}
  </span>
);

const ListingCard: React.FC<{ listing: MarketplaceListing; language: Language; onNavigate: Props['onNavigate'] }> =
  ({ listing, language, onNavigate }) => (
    <li className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#2C7A9C]">
          <MapPin className="h-3.5 w-3.5" />{destName(listing.destinationId, language)}
        </span>
        <DemoBadge language={language} />
      </div>
      <h3 className="mt-3 font-semibold leading-snug text-stone-900">{listing.title[language]}</h3>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-stone-600">{listing.summary[language]}</p>
      <p className="mt-3 inline-flex items-center gap-1 text-sm text-stone-700">
        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
        {listing.rating.toFixed(1)} · {tx(language, 'valoración de ejemplo', 'sample rating')}
      </p>
      <p className="mt-1 text-sm text-stone-700">
        {tx(language, 'Desde', 'From')} <strong>{listing.priceFromUsd.toLocaleString()} USD</strong> {listing.priceUnit[language]}
        <span className="text-stone-400"> · {tx(language, 'orientativo', 'indicative')}</span>
      </p>
      <button
        onClick={() => onNavigate(`marketplace-ficha:${listing.id}` as PageId)}
        className="mt-4 inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-[#142B1F] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#D4A373]"
      >
        {tx(language, 'Ver ficha y solicitar', 'View and request')}<ArrowRight className="h-3.5 w-3.5" />
      </button>
    </li>
  );

const Directory: React.FC<Props> = ({ language, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [destination, setDestination] = useState('todos');
  const [category, setCategory] = useState<'todas' | MarketplaceCategory>('todas');
  const [maxPrice, setMaxPrice] = useState(10000);
  const [minRating, setMinRating] = useState(0);

  const results = useMemo(() => MARKETPLACE_LISTINGS.filter((l) => {
    const hay = `${l.title[language]} ${destName(l.destinationId, language)}`.toLowerCase();
    return hay.includes(query.toLowerCase())
      && (destination === 'todos' || l.destinationId === destination)
      && (category === 'todas' || l.category === category)
      && l.priceFromUsd <= maxPrice
      && l.rating >= minRating;
  }), [query, destination, category, maxPrice, minRating, language]);

  const selectCls = 'w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-800';
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-[#142B1F] sm:text-4xl">
        {tx(language, 'Marketplace Patagonia + Antártida', 'Patagonia + Antarctica Marketplace')}
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        {tx(language,
          'Guías locales, tours, hoteles y cabañas, restaurantes, balsas y expediciones antárticas en un solo lugar: busca, compara y solicita tu reserva dentro de SURARIO. El pago se hace directamente con el proveedor tras confirmación por escrito; SURARIO cobra una comisión pactada al proveedor, sin costo extra para ti.',
          'Local guides, tours, hotels and cabins, restaurants, ferries and Antarctic expeditions in one place: search, compare and request your booking inside SURARIO. Payment goes directly to the provider after written confirmation; SURARIO charges the provider an agreed commission, at no extra cost to you.')}
      </p>
      <p className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        {tx(language,
          'Fase MVP: los anuncios actuales son ejemplos demo para revisar cómo funcionará. Ningún proveedor real aparece aún como cliente; los primeros proveedores verificados se publicarán tras acuerdo escrito.',
          'MVP phase: current listings are demo samples showing how it will work. No real provider is listed as a client yet; the first verified providers will be published after a written agreement.')}
      </p>

      <div className="mt-8 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          {tx(language, 'Buscar', 'Search')}
          <span className="relative mt-1 block">
            <Search className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tx(language, '¿Qué buscas?', 'What are you looking for?')}
              className="w-full rounded-xl border border-stone-300 py-2.5 pl-9 pr-3 text-sm normal-case tracking-normal text-stone-800" />
          </span>
        </label>
        <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          {tx(language, 'Destino', 'Destination')}
          <select value={destination} onChange={(e) => setDestination(e.target.value)} className={`${selectCls} mt-1`}>
            <option value="todos">{tx(language, 'Todos', 'All')}</option>
            {DESTINATION_GUIDES.map((g) => <option key={g.id} value={g.id}>{g.name[language]}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          {tx(language, 'Categoría', 'Category')}
          <select value={category} onChange={(e) => setCategory(e.target.value as never)} className={`${selectCls} mt-1`}>
            <option value="todas">{tx(language, 'Todas', 'All')}</option>
            {MARKETPLACE_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label[language]}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          {tx(language, 'Precio máx. orientativo', 'Max indicative price')}: {maxPrice.toLocaleString()} USD
          <input type="range" min={20} max={10000} step={20} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="mt-3 w-full" />
        </label>
        <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          {tx(language, 'Valoración mínima', 'Minimum rating')}
          <select value={minRating} onChange={(e) => setMinRating(Number(e.target.value))} className={`${selectCls} mt-1`}>
            <option value={0}>{tx(language, 'Cualquiera', 'Any')}</option>
            <option value={4.5}>4.5+</option><option value={4.8}>4.8+</option><option value={4.9}>4.9+</option>
          </select>
        </label>
      </div>

      <p className="mt-6 text-sm text-stone-500">{results.length} {tx(language, 'servicios de ejemplo', 'sample services')}</p>
      {results.length ? (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((l) => <ListingCard key={l.id} listing={l} language={language} onNavigate={onNavigate} />)}
        </ul>
      ) : (
        <p className="mt-3 rounded-2xl border border-stone-200 bg-white p-6 text-stone-600">
          {tx(language, 'Sin resultados con esos filtros. Prueba a ampliar el precio o cambiar de destino.', 'No results with those filters. Try widening the price or changing destination.')}
        </p>
      )}

      <div className="mt-10 rounded-2xl bg-[#142B1F] p-6 text-white sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">{tx(language, '¿Ofreces un servicio en la Patagonia o la Antártida?', 'Do you offer a service in Patagonia or Antarctica?')}</h2>
          <p className="mt-1 text-sm text-stone-300">{tx(language, 'Publica tu servicio en SURARIO y recibe solicitudes de viajeros que ya están planificando su ruta.', 'List your service on SURARIO and receive requests from travellers already planning their route.')}</p>
        </div>
        <button onClick={() => onNavigate('marketplace-publicar' as PageId)}
          className="mt-4 shrink-0 cursor-pointer rounded-xl bg-[#D4A373] px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#142B1F] sm:mt-0">
          {tx(language, 'Publica tu servicio', 'List your service')}
        </button>
      </div>
    </div>
  );
};

const RequestForm: React.FC<{ listing: MarketplaceListing; language: Language }> = ({ listing, language }) => {
  const [sent, setSent] = useState(false);
  const [consent, setConsent] = useState(false);
  const inputCls = 'mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm text-stone-800';
  const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-stone-500';

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Servicio: ${listing.title.es} (${listing.id})`,
      `Destino: ${destName(listing.destinationId, 'es')}`,
      `Fechas: ${f.get('from')} a ${f.get('to')}`,
      `Personas: ${f.get('people')}`,
      `Nombre: ${f.get('name')}`,
      `Correo: ${f.get('email')}`,
      `Mensaje: ${f.get('message')}`,
      'Consentimiento GDPR: sí, acepto que SURARIO pase mis datos al proveedor para gestionar esta solicitud.',
    ].join('\n');
    // Destino preparado: correo del proyecto vía cliente de correo del usuario.
    // Sin credenciales en código y sin envío a terceros hasta que Joan configure el CRM.
    window.location.href = `mailto:${MARKETPLACE_INBOX}?subject=${encodeURIComponent(`Solicitud marketplace: ${listing.title.es}`)}&body=${encodeURIComponent(lines)}`;
    setSent(true);
  };

  if (sent) return (
    <p className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm leading-relaxed text-emerald-900">
      <CheckCircle2 className="mb-2 h-5 w-5" />
      {tx(language,
        'Tu cliente de correo se ha abierto con la solicitud preparada para SURARIO. Envíala desde ahí y te responderemos con la confirmación del proveedor. Nada se ha enviado automáticamente.',
        'Your email client has opened with the request prepared for SURARIO. Send it from there and we will reply with the provider confirmation. Nothing was sent automatically.')}
    </p>
  );

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5">
      <h2 className="text-lg font-bold text-[#142B1F]">{tx(language, 'Solicitar reserva o presupuesto', 'Request booking or quote')}</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className={labelCls}>{tx(language, 'Desde', 'From')}<input required type="date" name="from" className={inputCls} /></label>
        <label className={labelCls}>{tx(language, 'Hasta', 'To')}<input required type="date" name="to" className={inputCls} /></label>
        <label className={labelCls}>{tx(language, 'Personas', 'People')}<input required type="number" min={1} max={30} defaultValue={2} name="people" className={inputCls} /></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelCls}>{tx(language, 'Nombre', 'Name')}<input required name="name" className={inputCls} /></label>
        <label className={labelCls}>{tx(language, 'Correo', 'Email')}<input required type="email" name="email" className={inputCls} /></label>
      </div>
      <label className={labelCls}>{tx(language, 'Mensaje', 'Message')}
        <textarea name="message" rows={4} className={inputCls} placeholder={tx(language, '¿Qué necesitas exactamente?', 'What exactly do you need?')} />
      </label>
      <label className="flex cursor-pointer items-start gap-2 text-sm leading-relaxed text-stone-600">
        <input required type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
        {tx(language,
          'Acepto que SURARIO trate mis datos y los pase al proveedor únicamente para gestionar esta solicitud, conforme a la política de privacidad.',
          'I agree that SURARIO may process my data and pass it to the provider solely to handle this request, under the privacy policy.')}
      </label>
      <button type="submit" disabled={!consent}
        className="cursor-pointer rounded-xl bg-[#142B1F] px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#D4A373] disabled:cursor-not-allowed disabled:opacity-40">
        {tx(language, 'Preparar solicitud', 'Prepare request')}
      </button>
      <p className="text-xs leading-relaxed text-stone-400">
        {tx(language,
          'Sin pago en esta web: primero confirmación por escrito del proveedor; después pagas directamente al proveedor.',
          'No payment on this site: first written provider confirmation; then you pay the provider directly.')}
      </p>
    </form>
  );
};

const Detail: React.FC<Props & { listing: MarketplaceListing }> = ({ listing, language, onNavigate }) => (
  <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
    <button onClick={() => onNavigate('marketplace' as PageId)} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
      {tx(language, '← Volver al marketplace', '← Back to the marketplace')}
    </button>
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <h1 className="text-3xl font-bold text-[#142B1F]">{listing.title[language]}</h1>
      <DemoBadge language={language} />
    </div>
    <p className="mt-2 inline-flex items-center gap-2 text-sm text-stone-600">
      <MapPin className="h-4 w-4" />{destName(listing.destinationId, language)}
      · <Star className="h-4 w-4 fill-amber-400 text-amber-400" />{listing.rating.toFixed(1)}
      · {tx(language, 'Idiomas: ES / EN (ejemplo)', 'Languages: ES / EN (sample)')}
    </p>
    <div className="mt-8 grid gap-8 lg:grid-cols-5">
      <div className="space-y-6 lg:col-span-3">
        <p className="leading-relaxed text-stone-700">{listing.description[language]}</p>
        <section>
          <h2 className="font-bold text-[#142B1F]">{tx(language, 'Qué incluye', 'What is included')}</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-stone-700">
            {listing.includes[language].map((i) => <li key={i}>{i}</li>)}
          </ul>
        </section>
        <dl className="grid gap-3 rounded-2xl border border-stone-200 bg-white p-5 text-sm sm:grid-cols-2">
          <div><dt className="font-semibold text-stone-500">{tx(language, 'Duración', 'Duration')}</dt><dd className="mt-1">{listing.duration[language]}</dd></div>
          <div><dt className="font-semibold text-stone-500">{tx(language, 'Grupo', 'Group')}</dt><dd className="mt-1">{listing.group[language]}</dd></div>
          <div><dt className="font-semibold text-stone-500">{tx(language, 'Precio orientativo', 'Indicative price')}</dt>
            <dd className="mt-1">{tx(language, 'Desde', 'From')} {listing.priceFromUsd.toLocaleString()} USD {listing.priceUnit[language]}</dd></div>
          <div><dt className="font-semibold text-stone-500">{tx(language, 'Cancelación', 'Cancellation')}</dt><dd className="mt-1">{listing.cancellation[language]}</dd></div>
        </dl>
        <section>
          <h2 className="font-bold text-[#142B1F]">{tx(language, 'Reseñas', 'Reviews')}</h2>
          {listing.reviews.map((r) => (
            <blockquote key={r.author} className="mt-3 rounded-2xl border border-stone-200 bg-white p-5 text-sm leading-relaxed text-stone-700">
              <span className="inline-flex items-center gap-1 font-semibold"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{r.rating.toFixed(1)}</span>
              <p className="mt-2">{r.text[language]}</p>
              <footer className="mt-2 text-xs uppercase tracking-wider text-stone-400">{r.author} · {tx(language, 'ejemplo', 'sample')}</footer>
            </blockquote>
          ))}
        </section>
        <button onClick={() => onNavigate(`destino-guia:${listing.destinationId}` as PageId)}
          className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
          {tx(language, `Guía completa de ${destName(listing.destinationId, language)}`, `Complete ${destName(listing.destinationId, language)} guide`)}
        </button>
      </div>
      <div className="lg:col-span-2"><RequestForm listing={listing} language={language} /></div>
    </div>
  </div>
);

const Publish: React.FC<Props> = ({ language }) => {
  const [sent, setSent] = useState(false);
  const inputCls = 'mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm text-stone-800';
  const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-stone-500';
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Negocio: ${f.get('business')}`, `Categoría: ${f.get('category')}`, `Destino: ${f.get('destination')}`,
      `Contacto: ${f.get('name')} <${f.get('email')}>`, `Web/redes: ${f.get('web')}`, `Mensaje: ${f.get('message')}`,
      'Consentimiento: acepto que SURARIO me contacte sobre publicar mi servicio.',
    ].join('\n');
    window.location.href = `mailto:${MARKETPLACE_INBOX}?subject=${encodeURIComponent('Alta de proveedor marketplace SURARIO')}&body=${encodeURIComponent(lines)}`;
    setSent(true);
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-[#142B1F] sm:text-4xl">{tx(language, 'Publica tu servicio en SURARIO', 'List your service on SURARIO')}</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
        {tx(language,
          'SURARIO une Patagonia y Antártida en una guía editorial bilingüe donde el viajero planifica todo su viaje. Si eres guía local, cabaña, hotel pequeño, restaurante, empresa de tours, balsa o operador antártico, publica tu servicio y recibe solicitudes cualificadas sin pagar cuota de alta: solo comisión por reserva cerrada originada en SURARIO.',
          'SURARIO joins Patagonia and Antarctica in a bilingual editorial guide where travellers plan their whole trip. If you are a local guide, cabin, small hotel, restaurant, tour company, ferry or Antarctic operator, list your service and receive qualified requests with no sign-up fee: only commission on closed bookings originating on SURARIO.')}
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <section>
            <h2 className="text-xl font-bold text-[#142B1F]">{tx(language, '¿Cómo funciona?', 'How does it work?')}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-stone-700">
              <li>{tx(language, 'Nos cuentas tu servicio con el formulario y lo verificamos manualmente.', 'Tell us about your service with the form and we verify it manually.')}</li>
              <li>{tx(language, 'Publicamos tu ficha en español e inglés, enlazada desde la guía de tu destino.', 'We publish your listing in Spanish and English, linked from your destination guide.')}</li>
              <li>{tx(language, 'Recibes solicitudes con fechas, personas y contacto; confirmas disponibilidad y precio por escrito.', 'You receive requests with dates, party size and contact; you confirm availability and price in writing.')}</li>
              <li>{tx(language, 'El viajero te paga directamente. SURARIO factura la comisión pactada solo sobre reservas cerradas.', 'The traveller pays you directly. SURARIO invoices the agreed commission only on closed bookings.')}</li>
            </ol>
          </section>
          <section>
            <h2 className="text-xl font-bold text-[#142B1F]">{tx(language, 'Comisión orientativa por categoría', 'Indicative commission by category')}</h2>
            <ul className="mt-3 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
              {MARKETPLACE_CATEGORIES.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
                  <span className="font-semibold text-stone-800">{c.label[language]}</span>
                  <span className="text-stone-600">{c.commission[language]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs leading-relaxed text-stone-400">
              {tx(language, 'Rangos orientativos de la fase MVP; la comisión exacta se pacta por escrito con cada proveedor antes de publicar.', 'Indicative MVP ranges; the exact commission is agreed in writing with each provider before publishing.')}
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-[#142B1F]">{tx(language, 'Requisitos', 'Requirements')}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-stone-700">
              <li>{tx(language, 'Actividad real y verificable en la Patagonia o la Antártida, con habilitaciones que apliquen.', 'Real, verifiable activity in Patagonia or Antarctica, with applicable permits.')}</li>
              <li>{tx(language, 'Precios y condiciones claros, y respuesta a solicitudes en un plazo pactado.', 'Clear prices and terms, and replies to requests within an agreed timeframe.')}</li>
              <li>{tx(language, 'Fotos propias o con permiso, y descripción honesta del servicio.', 'Your own or permitted photos, and an honest service description.')}</li>
            </ul>
          </section>
        </div>
        <div className="lg:col-span-2">
          {sent ? (
            <p className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm leading-relaxed text-emerald-900">
              <CheckCircle2 className="mb-2 h-5 w-5" />
              {tx(language, 'Tu cliente de correo se ha abierto con el alta preparada para SURARIO. Envíala desde ahí y te contactaremos. Nada se ha enviado automáticamente.',
                'Your email client has opened with the sign-up prepared for SURARIO. Send it from there and we will contact you. Nothing was sent automatically.')}
            </p>
          ) : (
            <form onSubmit={submit} className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5">
              <h2 className="text-lg font-bold text-[#142B1F]">{tx(language, 'Alta de interés', 'Register your interest')}</h2>
              <label className={labelCls}>{tx(language, 'Negocio', 'Business')}<input required name="business" className={inputCls} /></label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={labelCls}>{tx(language, 'Categoría', 'Category')}
                  <select name="category" className={inputCls}>
                    {MARKETPLACE_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label[language]}</option>)}
                  </select>
                </label>
                <label className={labelCls}>{tx(language, 'Destino', 'Destination')}
                  <select name="destination" className={inputCls}>
                    {DESTINATION_GUIDES.map((g) => <option key={g.id} value={g.id}>{g.name[language]}</option>)}
                  </select>
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={labelCls}>{tx(language, 'Nombre', 'Name')}<input required name="name" className={inputCls} /></label>
                <label className={labelCls}>{tx(language, 'Correo', 'Email')}<input required type="email" name="email" className={inputCls} /></label>
              </div>
              <label className={labelCls}>{tx(language, 'Web o redes', 'Website or social')}<input name="web" className={inputCls} /></label>
              <label className={labelCls}>{tx(language, 'Tu servicio', 'Your service')}
                <textarea name="message" rows={4} className={inputCls} placeholder={tx(language, '¿Qué ofreces, dónde y en qué temporada?', 'What do you offer, where and in which season?')} />
              </label>
              <label className="flex cursor-pointer items-start gap-2 text-sm leading-relaxed text-stone-600">
                <input required type="checkbox" className="mt-1" />
                {tx(language, 'Acepto que SURARIO me contacte sobre publicar mi servicio y trate mis datos conforme a la política de privacidad.',
                  'I agree that SURARIO may contact me about listing my service and process my data under the privacy policy.')}
              </label>
              <button type="submit" className="cursor-pointer rounded-xl bg-[#142B1F] px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#D4A373]">
                {tx(language, 'Preparar alta', 'Prepare sign-up')}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const MarketplaceView: React.FC<Props> = ({ page, language, onNavigate }) => {
  if (page === 'marketplace-publicar') return <Publish page={page} language={language} onNavigate={onNavigate} />;
  if (typeof page === 'string' && page.startsWith('marketplace-ficha:')) {
    const listing = marketplaceListing(page.slice('marketplace-ficha:'.length));
    if (listing) return <Detail page={page} language={language} onNavigate={onNavigate} listing={listing} />;
  }
  return <Directory page={page} language={language} onNavigate={onNavigate} />;
};

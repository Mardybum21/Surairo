import React from 'react';
import type { Language, PageId } from '../../types';
import { DESTINATION_GUIDES, destinationGuide } from '../../data/platformGuides';
import { listingsForDestination } from '../../data/marketplace';
import { affiliateSlot, affiliateUrl, type AffiliateSlot, type AffiliateSlotId } from '../../data/affiliateSlots';
import type { DestinationGuide, LList, LText } from '../../data/platformTypes';
import {
  ArrowRight, BedDouble, Bus, CalendarDays, Car, Compass, Footprints,
  Info, MapPin, Mountain, Plane, Ship, ShoppingBag, Ticket, UtensilsCrossed, Wallet,
} from 'lucide-react';

interface Props {
  page: PageId;
  language: Language;
  onNavigate: (page: PageId) => void;
}

const tx = (language: Language, es: string, en: string) => (language === 'en' ? en : es);

/** Tarjeta de espacio de afiliado: pendiente de ID o enlace activo al proveedor. */
export const AffiliateCard: React.FC<{ slot: AffiliateSlot; language: Language }> = ({ slot, language }) => {
  const url = affiliateUrl(slot);
  return (
    <li className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5">
      <p className="font-semibold text-stone-900">{slot.label[language]}</p>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-stone-600">{slot.purpose[language]}</p>
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="sponsored nofollow noopener"
          className="mt-4 inline-flex items-center gap-2 self-start rounded-xl bg-[#142B1F] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#D4A373]"
        >
          {tx(language, 'Reservar en el proveedor', 'Book with the provider')}
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      ) : (
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-amber-700">
          {tx(language, 'Pendiente de activación', 'Pending activation')}
        </p>
      )}
      <p className="mt-2 text-xs leading-relaxed text-stone-400">
        {tx(
          language,
          'La reserva se cierra siempre en la web del proveedor, nunca en SURARIO.',
          'Booking always closes on the provider’s website, never on SURARIO.',
        )}
      </p>
    </li>
  );
};

const SlotGrid: React.FC<{ ids: AffiliateSlotId[]; language: Language }> = ({ ids, language }) => (
  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {ids.map((id) => (
      <AffiliateCard key={id} slot={affiliateSlot(id)} language={language} />
    ))}
  </ul>
);

const Transparency: React.FC<{ language: Language; onNavigate: (page: PageId) => void }> = ({ language, onNavigate }) => (
  <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
    <div className="flex items-start gap-3">
      <Info className="mt-1 h-5 w-5 shrink-0 text-[#2C7A9C]" />
      <div>
        <h2 className="font-serif text-2xl font-bold text-stone-900">
          {tx(language, 'Transparencia de afiliación', 'Affiliate transparency')}
        </h2>
        <p className="mt-2 leading-relaxed text-stone-700">
          {tx(
            language,
            'SURARIO es una guía editorial independiente, no una agencia: no vendemos ni cobramos reservas. Cuando activemos enlaces de afiliación, la reserva se cerrará en la web del proveedor y SURARIO podrá recibir una comisión sin costo extra para ti. Mientras un programa esté pendiente de activación, su espacio no enlaza a ninguna parte: sin IDs inventados ni enlaces falsos.',
            'SURARIO is an independent editorial guide, not an agency: we do not sell or charge for bookings. When affiliate links are activated, booking closes on the provider’s website and SURARIO may earn a commission at no extra cost to you. While a programme is pending activation, its space links nowhere: no invented IDs, no fake links.',
          )}
        </p>
        <button
          onClick={() => onNavigate('transparencia-afiliacion')}
          className="mt-3 cursor-pointer text-sm font-semibold text-[#2C7A9C] underline"
        >
          {tx(language, 'Cómo funciona nuestra transparencia de afiliación', 'How our affiliate transparency works')}
        </button>
      </div>
    </div>
  </section>
);

const SectionList: React.FC<{ title: string; icon: React.ReactNode; items: string[]; id: string }> = ({ title, icon, items, id }) => (
  <section id={id} className="scroll-mt-28 space-y-4">
    <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#142B1F] text-[#D4A373]">{icon}</span>
      {title}
    </h2>
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="rounded-2xl border border-stone-200 bg-white p-4 leading-relaxed text-stone-700">
          {item}
        </li>
      ))}
    </ul>
  </section>
);

const Faqs: React.FC<{ language: Language; faqs: DestinationGuide['faqs'] }> = ({ language, faqs }) => (
  <section className="space-y-4">
    <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
      {tx(language, 'Preguntas frecuentes', 'Frequently asked questions')}
    </h2>
    <div className="space-y-3">
      {faqs.map((faq) => (
        <details key={faq.question[language]} className="rounded-2xl border border-stone-200 bg-white p-5">
          <summary className="cursor-pointer font-semibold text-stone-900">{faq.question[language]}</summary>
          <p className="mt-3 leading-relaxed text-stone-700">{faq.answer[language]}</p>
        </details>
      ))}
    </div>
  </section>
);

const DestinationIndex: React.FC<{ language: Language; onNavigate: (page: PageId) => void }> = ({ language, onNavigate }) => (
  <section className="space-y-4">
    <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
      {tx(language, 'Guías completas por destino', 'Complete guides by destination')}
    </h2>
    <p className="leading-relaxed text-stone-700">
      {tx(
        language,
        'Cada destino en un solo lugar: información útil, excursiones con guía, hoteles y cabañas, restaurantes, transporte y balsas, y material recomendado.',
        'Every destination in one place: useful information, guided tours, hotels and cabins, restaurants, transport and ferries, and recommended gear.',
      )}
    </p>
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {DESTINATION_GUIDES.map((guide) => (
        <li key={guide.id}>
          <button
            onClick={() => onNavigate(`destino-guia:${guide.id}` as PageId)}
            className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-stone-200 bg-white p-4 text-left transition-colors hover:border-[#142B1F]"
          >
            <span>
              <span className="block font-semibold text-stone-900">{guide.name[language]}</span>
              <span className="block text-xs uppercase tracking-wider text-stone-400">{guide.country}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#D4A373]" />
          </button>
        </li>
      ))}
    </ul>
  </section>
);

const Hero: React.FC<{ language: Language; eyebrow: LText; title: LText; intro: LText }> = ({ language, eyebrow, title, intro }) => (
  <section className="rounded-3xl bg-[#142B1F] p-6 text-white sm:p-10">
    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A373]">{eyebrow[language]}</p>
    <h1 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">{title[language]}</h1>
    <p className="mt-4 max-w-3xl font-light leading-relaxed text-stone-200">{intro[language]}</p>
  </section>
);

/* ---------------- Guía completa de destino ---------------- */

const DestinationGuideView: React.FC<{ guide: DestinationGuide; language: Language; onNavigate: (page: PageId) => void }> = ({ guide, language, onNavigate }) => {
  const anchors: { id: string; label: LText }[] = [
    { id: 'informacion', label: { es: 'Información útil', en: 'Useful information' } },
    { id: 'excursiones', label: { es: 'Excursiones y tours', en: 'Tours' } },
    { id: 'alojamiento', label: { es: 'Hoteles y cabañas', en: 'Hotels and cabins' } },
    { id: 'restaurantes', label: { es: 'Restaurantes', en: 'Restaurants' } },
    { id: 'transporte', label: { es: 'Transporte y balsas', en: 'Transport and ferries' } },
    { id: 'material', label: { es: 'Material', en: 'Gear' } },
    { id: 'reservas', label: { es: 'Reservas', en: 'Bookings' } },
  ];
  const related = guide.related.map((id) => destinationGuide(id)).filter(Boolean) as DestinationGuide[];
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <Hero
        language={language}
        eyebrow={{ es: `Guía completa · ${guide.country}`, en: `Complete guide · ${guide.country}` }}
        title={guide.name}
        intro={guide.intro}
      />
      <nav aria-label={tx(language, 'Secciones de la guía', 'Guide sections')} className="flex flex-wrap gap-2">
        {anchors.map((anchor) => (
          <a key={anchor.id} href={`#${anchor.id}`} className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-stone-700 hover:border-[#142B1F]">
            {anchor.label[language]}
          </a>
        ))}
      </nav>

      <SectionList id="informacion" title={tx(language, 'Información útil', 'Useful information')} icon={<Info className="h-5 w-5" />} items={guide.info[language]} />
      <SectionList id="excursiones" title={tx(language, 'Excursiones y tours con guía', 'Guided tours and excursions')} icon={<Footprints className="h-5 w-5" />} items={guide.tours[language]} />
      <SectionList id="alojamiento" title={tx(language, 'Hoteles, cabañas y lodges: dónde dormir', 'Hotels, cabins and lodges: where to stay')} icon={<BedDouble className="h-5 w-5" />} items={guide.stay[language]} />
      <SectionList id="restaurantes" title={tx(language, 'Restaurantes y dónde comer', 'Restaurants and where to eat')} icon={<UtensilsCrossed className="h-5 w-5" />} items={guide.food[language]} />
      <SectionList id="transporte" title={tx(language, 'Transporte, balsas y transbordadores', 'Transport, ferries and crossings')} icon={<Ship className="h-5 w-5" />} items={guide.transport[language]} />
      <SectionList id="material" title={tx(language, 'Material y equipamiento recomendado', 'Recommended gear and equipment')} icon={<ShoppingBag className="h-5 w-5" />} items={guide.gear[language]} />

      <section id="reservas" className="scroll-mt-28 space-y-4">
        <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#142B1F] text-[#D4A373]"><Ticket className="h-5 w-5" /></span>
          {tx(language, `Reservas para ${guide.name.es}`, `Bookings for ${guide.name.en}`)}
        </h2>
        <SlotGrid language={language} ids={guide.id === 'ushuaia'
          ? ['civitatis', 'getyourguide', 'alojamiento', 'vuelos', 'operadores-antartida', 'seguro']
          : ['civitatis', 'getyourguide', 'alojamiento', 'coches', 'vuelos', 'amazon']} />
      </section>

      <section id="marketplace" className="scroll-mt-28 space-y-4">
        <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
          {tx(language, `Marketplace en ${guide.name.es}`, `Marketplace in ${guide.name.en}`)}
        </h2>
        <p className="leading-relaxed text-stone-600">
          {tx(language,
            'Proveedores locales de este destino dentro de SURARIO: busca, compara y solicita tu reserva sin salir de la guía. En fase MVP los anuncios son ejemplos demo hasta que se incorporen proveedores verificados.',
            'Local providers for this destination inside SURARIO: search, compare and request your booking without leaving the guide. In the MVP phase listings are demo samples until verified providers join.')}
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {listingsForDestination(guide.id).map((listing) => (
            <li key={listing.id}>
              <button onClick={() => onNavigate(`marketplace-ficha:${listing.id}` as PageId)} className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 text-left hover:border-[#142B1F]">
                <span>
                  <span className="block font-semibold text-stone-900">{listing.title[language]}</span>
                  <span className="mt-1 block text-sm text-stone-500">
                    {tx(language, 'Desde', 'From')} {listing.priceFromUsd.toLocaleString()} USD {listing.priceUnit[language]} · {tx(language, 'ejemplo demo', 'demo sample')}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#D4A373]" />
              </button>
            </li>
          ))}
        </ul>
        <button onClick={() => onNavigate('marketplace')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
          {tx(language, 'Ver todo el marketplace', 'See the full marketplace')}
        </button>
      </section>

      <Faqs language={language} faqs={guide.faqs} />
      <Transparency language={language} onNavigate={onNavigate} />

      {related.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-stone-900">
            {tx(language, 'Destinos relacionados', 'Related destinations')}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {related.map((rel) => (
              <li key={rel.id}>
                <button onClick={() => onNavigate(`destino-guia:${rel.id}` as PageId)} className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-stone-200 bg-white p-4 text-left hover:border-[#142B1F]">
                  <span className="font-semibold text-stone-900">{rel.name[language]}</span>
                  <ArrowRight className="h-4 w-4 text-[#D4A373]" />
                </button>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <button onClick={() => onNavigate('reservas')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
              {tx(language, 'Todas las reservas en un solo lugar', 'All bookings in one place')}
            </button>
            <button onClick={() => onNavigate('planificador')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
              {tx(language, 'Planificador del viaje austral', 'Southern journey planner')}
            </button>
            {guide.id === 'ushuaia' && (
              <button onClick={() => onNavigate('antartida')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
                {tx(language, 'Ushuaia, puerta de la Antártida', 'Ushuaia, gateway to Antarctica')}
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

/* ---------------- Hub: Reservas ---------------- */

const FERRY_ROWS: Record<Language, string[][]> = {
  es: [
    ['Canal de Chacao (Pargua–Chacao)', 'Acceso a la isla de Chiloé', 'Cruce corto y frecuente; confirmar horarios y viento antes de viajar'],
    ['Transbordadores Carretera Austral', 'Hornopirén–Caleta Gonzalo y tramos de fiordos', 'Reserva anticipada en temporada alta; horarios estacionales'],
    ['Lago Todos los Santos', 'Petrohué–Peulla (Cruce Andino)', 'Catamarán turístico; enlaza con Bariloche por pasos andinos'],
    ['Lago Nahuel Huapi', 'Puerto Pañuelo–Puerto Blest / isla Victoria', 'Navegaciones turísticas desde Bariloche'],
    ['Primera Angostura', 'Cruce del estrecho de Magallanes a Tierra del Fuego', 'Balsa frecuente; el viento puede suspender salidas'],
    ['Punta Arenas–Porvenir', 'Ferry a Tierra del Fuego chilena', 'Horarios según día; reservar vehículo con antelación'],
    ['Punta Arenas–Puerto Williams', 'Ferry austral por canales patagónicos', 'Travesía larga, salidas limitadas por semana'],
    ['Canal Beagle', 'Navegaciones desde Ushuaia', 'Excursiones a faro, islas y fauna; salidas diarias en temporada'],
  ],
  en: [
    ['Chacao Channel (Pargua–Chacao)', 'Access to Chiloé Island', 'Short, frequent crossing; check schedules and wind before travelling'],
    ['Carretera Austral ferries', 'Hornopirén–Caleta Gonzalo and fjord legs', 'Book ahead in high season; seasonal schedules'],
    ['Todos los Santos Lake', 'Petrohué–Peulla (Andean Crossing)', 'Tourist catamaran; connects to Bariloche over Andean passes'],
    ['Nahuel Huapi Lake', 'Puerto Pañuelo–Puerto Blest / Victoria Island', 'Tourist sailings from Bariloche'],
    ['Primera Angostura', 'Strait of Magellan crossing to Tierra del Fuego', 'Frequent ferry; wind can suspend departures'],
    ['Punta Arenas–Porvenir', 'Ferry to Chilean Tierra del Fuego', 'Schedules vary by day; book vehicles ahead'],
    ['Punta Arenas–Puerto Williams', 'Austral ferry through Patagonian channels', 'Long crossing, limited weekly departures'],
    ['Beagle Channel', 'Sailings from Ushuaia', 'Lighthouse, island and wildlife trips; daily in season'],
  ],
};

const BookingsHub: React.FC<Props> = ({ language, onNavigate }) => (
  <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
    <Hero
      language={language}
      eyebrow={{ es: 'Patagonia + Antártida', en: 'Patagonia + Antarctica' }}
      title={{ es: 'Reservas: todo en un solo lugar', en: 'Bookings: everything in one place' }}
      intro={{
        es: 'Excursiones con guía, hoteles y cabañas, tours de varios días, balsas y transbordadores, coches, vuelos internos y expediciones antárticas. Decide aquí; la reserva se cierra en la web del proveedor.',
        en: 'Guided tours, hotels and cabins, multi-day tours, ferries, rental cars, domestic flights and Antarctic expeditions. Decide here; booking closes on the provider’s website.',
      }}
    />

    <section className="rounded-2xl bg-[#142B1F] p-6 text-white sm:flex sm:items-center sm:justify-between">
      <div>
        <h2 className="text-xl font-bold">{tx(language, 'Marketplace SURARIO: proveedores locales', 'SURARIO Marketplace: local providers')}</h2>
        <p className="mt-1 text-sm leading-relaxed text-stone-300">
          {tx(language, 'Guías, cabañas, restaurantes, tours y balsas publicados por proveedores locales: solicita tu reserva dentro de SURARIO y paga directamente al proveedor tras confirmación por escrito.',
            'Guides, cabins, restaurants, tours and ferries listed by local providers: request your booking inside SURARIO and pay the provider directly after written confirmation.')}
        </p>
      </div>
      <button onClick={() => onNavigate('marketplace')} className="mt-4 shrink-0 cursor-pointer rounded-xl bg-[#D4A373] px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#142B1F] sm:mt-0">
        {tx(language, 'Ir al marketplace', 'Go to the marketplace')}
      </button>
    </section>

    <section className="space-y-4">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        <Footprints className="h-6 w-6 text-[#2C7A9C]" />
        {tx(language, 'Excursiones, tours y guías', 'Tours, excursions and guides')}
      </h2>
      <SlotGrid language={language} ids={['civitatis', 'getyourguide', 'tourradar']} />
    </section>

    <section className="space-y-4">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        <BedDouble className="h-6 w-6 text-[#2C7A9C]" />
        {tx(language, 'Hoteles, cabañas y lodges', 'Hotels, cabins and lodges')}
      </h2>
      <SlotGrid language={language} ids={['alojamiento']} />
      <button onClick={() => onNavigate('alojamientos')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
        {tx(language, 'Ver alojamientos seleccionados por destino', 'See selected stays by destination')}
      </button>
    </section>

    <section className="space-y-4">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        <Ship className="h-6 w-6 text-[#2C7A9C]" />
        {tx(language, 'Balsas, transbordadores y navegaciones', 'Ferries, crossings and sailings')}
      </h2>
      <p className="leading-relaxed text-stone-700">
        {tx(
          language,
          'Los cruces en balsa son parte del viaje austral. Información orientativa verificada en diciembre de 2026: confirma siempre horarios, reserva de vehículo y estado del viento con el operador antes de viajar.',
          'Ferry crossings are part of the southern journey. Indicative information checked in December 2026: always confirm schedules, vehicle booking and wind conditions with the operator before travelling.',
        )}
      </p>
      <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50">
              <th className="p-4 font-semibold text-stone-900">{tx(language, 'Cruce', 'Crossing')}</th>
              <th className="p-4 font-semibold text-stone-900">{tx(language, 'Para qué sirve', 'What it connects')}</th>
              <th className="p-4 font-semibold text-stone-900">{tx(language, 'A tener en cuenta', 'Good to know')}</th>
            </tr>
          </thead>
          <tbody>
            {FERRY_ROWS[language].map((row) => (
              <tr key={row[0]} className="border-b border-stone-100 last:border-0">
                <td className="p-4 font-medium text-stone-900">{row[0]}</td>
                <td className="p-4 text-stone-700">{row[1]}</td>
                <td className="p-4 text-stone-600">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section className="space-y-4">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        <Car className="h-6 w-6 text-[#2C7A9C]" />
        {tx(language, 'Coches, vuelos y conectividad', 'Cars, flights and connectivity')}
      </h2>
      <SlotGrid language={language} ids={['coches', 'vuelos', 'esim']} />
    </section>

    <section className="space-y-4">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        <Compass className="h-6 w-6 text-[#2C7A9C]" />
        {tx(language, 'Antártida: expediciones y seguro', 'Antarctica: expeditions and insurance')}
      </h2>
      <SlotGrid language={language} ids={['operadores-antartida', 'seguro']} />
      <div className="flex flex-wrap gap-3">
        <button onClick={() => onNavigate('antartida-costo-2027')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
          {tx(language, '¿Cuánto cuesta viajar a la Antártida en 2027?', 'How much does an Antarctica trip cost in 2027?')}
        </button>
        <button onClick={() => onNavigate('antartida-last-minute-ushuaia')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
          {tx(language, 'Last-minute en Ushuaia', 'Last minute in Ushuaia')}
        </button>
      </div>
    </section>

    <DestinationIndex language={language} onNavigate={onNavigate} />
    <Transparency language={language} onNavigate={onNavigate} />
  </div>
);

/* ---------------- Hub: Material ---------------- */

const GEAR_CATEGORIES: { title: LText; items: LList }[] = [
  {
    title: { es: 'Capas y ropa técnica', en: 'Layers and technical clothing' },
    items: {
      es: ['Primera capa térmica de lana merina o sintética', 'Capa intermedia de forro polar o pluma ligera', 'Chaqueta impermeable cortavientos con capucha', 'Pantalón impermeable o cubrepantalón para zodiac y lluvia'],
      en: ['Merino or synthetic thermal base layer', 'Fleece or light down mid-layer', 'Waterproof windproof hooded jacket', 'Waterproof trousers or overtrousers for zodiacs and rain'],
    },
  },
  {
    title: { es: 'Calzado y pies', en: 'Footwear and feet' },
    items: {
      es: ['Botas de senderismo impermeables ya usadas y domadas', 'Calcetines técnicos de lana, varios pares', 'Calzado cómodo para ciudad y a bordo', 'Polainas si harás senderos con barro o nieve'],
      en: ['Waterproof hiking boots, already broken in', 'Technical wool socks, several pairs', 'Comfortable shoes for town and on board', 'Gaiters for muddy or snowy trails'],
    },
  },
  {
    title: { es: 'Mochila y organización', en: 'Backpack and organisation' },
    items: {
      es: ['Mochila de día de 20–30 litros con funda impermeable', 'Bolsas estancas para electrónica y documentos', 'Botella reutilizable y termo', 'Bastones de senderismo si tus rodillas lo agradecen'],
      en: ['20–30 litre daypack with rain cover', 'Dry bags for electronics and documents', 'Reusable bottle and flask', 'Trekking poles if your knees appreciate them'],
    },
  },
  {
    title: { es: 'Protección y salud', en: 'Protection and health' },
    items: {
      es: ['Protector solar alto y gafas de sol con cordón', 'Gorro, guantes impermeables y braga de cuello', 'Medicación personal y botiquín básico', 'Remedio para el mareo si cruzas el Drake o navegas canales'],
      en: ['High-factor sunscreen and sunglasses with strap', 'Hat, waterproof gloves and neck gaiter', 'Personal medication and basic first-aid kit', 'Seasickness remedy if crossing the Drake or sailing channels'],
    },
  },
];

const GearHub: React.FC<Props> = ({ language, onNavigate }) => (
  <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
    <Hero
      language={language}
      eyebrow={{ es: 'Compra de material', en: 'Gear shopping' }}
      title={{ es: 'Material y equipaje', en: 'Gear and packing' }}
      intro={{
        es: 'Qué comprar y qué llevar para el viento patagónico y el frío antártico, por categorías. Las compras se cierran en la tienda del proveedor, como Amazon, cuando los enlaces estén activados.',
        en: 'What to buy and bring for Patagonian wind and Antarctic cold, by category. Purchases close in the provider’s store, such as Amazon, once links are activated.',
      }}
    />
    <div className="grid gap-6 md:grid-cols-2">
      {GEAR_CATEGORIES.map((category) => (
        <section key={category.title.es} className="rounded-3xl border border-stone-200 bg-white p-6">
          <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-stone-900">
            <Mountain className="h-5 w-5 text-[#2C7A9C]" />
            {category.title[language]}
          </h2>
          <ul className="mt-4 space-y-2">
            {category.items[language].map((item) => (
              <li key={item} className="flex gap-2 leading-relaxed text-stone-700">
                <span className="text-[#D4A373]">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>

    <section className="space-y-4">
      <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        {tx(language, 'Dónde comprar y servicios útiles', 'Where to buy and useful services')}
      </h2>
      <SlotGrid language={language} ids={['amazon', 'seguro', 'esim']} />
      <button onClick={() => onNavigate('antartida-equipaje')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
        {tx(language, 'Equipaje para la Antártida: qué presta el operador', 'Antarctica packing: what the operator provides')}
      </button>
    </section>

    <section className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
      <table className="w-full min-w-[560px] text-left text-sm">
        <caption className="p-4 text-left font-serif text-lg font-bold text-stone-900">
          {tx(language, 'Patagonia frente a Antártida: qué cambia', 'Patagonia versus Antarctica: what changes')}
        </caption>
        <thead>
          <tr className="border-b border-stone-200 bg-stone-50">
            <th className="p-4 font-semibold text-stone-900">{tx(language, 'Aspecto', 'Aspect')}</th>
            <th className="p-4 font-semibold text-stone-900">Patagonia</th>
            <th className="p-4 font-semibold text-stone-900">{tx(language, 'Antártida', 'Antarctica')}</th>
          </tr>
        </thead>
        <tbody>
          {[
            [tx(language, 'Enemigo principal', 'Main enemy'), tx(language, 'Viento y lluvia cambiante', 'Wind and changeable rain'), tx(language, 'Frío, viento y zodiac con salpicaduras', 'Cold, wind and spray in zodiacs')],
            [tx(language, 'Botas', 'Boots'), tx(language, 'Senderismo impermeables propias', 'Your own waterproof hiking boots'), tx(language, 'Botas de goma de desembarco, a menudo prestadas', 'Landing rubber boots, often provided')],
            [tx(language, 'Chaqueta', 'Jacket'), tx(language, 'Impermeable cortavientos', 'Waterproof windproof shell'), tx(language, 'Parka de expedición, a menudo incluida', 'Expedition parka, often included')],
            [tx(language, 'Seguro', 'Insurance'), tx(language, 'Viaje y actividades de aventura', 'Travel and adventure activities'), tx(language, 'Evacuación médica con límites altos exigidos', 'Medical evacuation with high required limits')],
          ].map((row) => (
            <tr key={row[0]} className="border-b border-stone-100 last:border-0">
              <td className="p-4 font-medium text-stone-900">{row[0]}</td>
              <td className="p-4 text-stone-700">{row[1]}</td>
              <td className="p-4 text-stone-700">{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>

    <DestinationIndex language={language} onNavigate={onNavigate} />
    <Transparency language={language} onNavigate={onNavigate} />
  </div>
);

/* ---------------- Hub: Planificador ---------------- */

const PlannerHub: React.FC<Props> = ({ language, onNavigate }) => (
  <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
    <Hero
      language={language}
      eyebrow={{ es: 'Presupuesto · Temporada · Itinerarios', en: 'Budget · Season · Itineraries' }}
      title={{ es: 'Planificador del viaje austral', en: 'Southern journey planner' }}
      intro={{
        es: 'Todo el viaje en un solo lugar: cuánto cuesta, cuándo ir, qué itinerario encaja con tus días y en qué orden reservar para no quedarte sin plazas.',
        en: 'The whole trip in one place: what it costs, when to go, which itinerary fits your days and in what order to book so you do not miss out.',
      }}
    />

    <section className="space-y-4">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        <Wallet className="h-6 w-6 text-[#2C7A9C]" />
        {tx(language, 'Presupuesto orientativo', 'Indicative budget')}
      </h2>
      <p className="leading-relaxed text-stone-700">
        {tx(
          language,
          'Rangos orientativos verificados en diciembre de 2026 para la parte antártica; la parte patagónica depende mucho del nivel de alojamiento y de si alquilas coche. Ningún precio es una tarifa cerrada.',
          'Indicative ranges checked in December 2026 for the Antarctic leg; the Patagonian leg depends heavily on accommodation level and whether you rent a car. No price here is a fixed fare.',
        )}
      </p>
      <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50">
              <th className="p-4 font-semibold text-stone-900">{tx(language, 'Viaje', 'Trip')}</th>
              <th className="p-4 font-semibold text-stone-900">{tx(language, 'Duración', 'Length')}</th>
              <th className="p-4 font-semibold text-stone-900">{tx(language, 'Expedición orientativa', 'Indicative expedition')}</th>
              <th className="p-4 font-semibold text-stone-900">{tx(language, 'Extras a sumar', 'Extras to add')}</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['14', tx(language, 'Ushuaia + península clásica', 'Ushuaia + classic Peninsula'), '8.700–18.000 USD', tx(language, 'Vuelos, seguro y margen: 1.500–4.000 USD', 'Flights, insurance and buffer: 1,500–4,000 USD')],
              ['21', tx(language, 'Calafate/Chaltén o Paine + expedición', 'Calafate/Chaltén or Paine + expedition'), '8.700–18.000 USD', tx(language, 'Semana patagónica según alojamiento', 'Patagonian week by accommodation level')],
              ['21 fly-cruise', tx(language, 'Torres del Paine + aerocrucero', 'Torres del Paine + fly-cruise'), '14.700–24.000 USD', tx(language, 'Logística chilena compartida', 'Shared Chilean logistics')],
              ['28', tx(language, 'Travesía austral o Georgia del Sur', 'Austral traverse or South Georgia'), '16.400–30.000 USD', tx(language, 'Más noches, menos prisa, más margen', 'More nights, less rush, more buffer')],
            ].map((row) => (
              <tr key={row[0]} className="border-b border-stone-100 last:border-0">
                <td className="p-4 font-medium text-stone-900">{row[1]}</td>
                <td className="p-4 text-stone-700">{row[0]} {tx(language, 'días', 'days')}</td>
                <td className="p-4 text-stone-700">{row[2]}</td>
                <td className="p-4 text-stone-600">{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button onClick={() => onNavigate('antartida-combinado-presupuesto')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
        {tx(language, 'Patagonia + Antártida con presupuesto, en detalle', 'Patagonia + Antarctica budget in detail')}
      </button>
    </section>

    <section className="space-y-4">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        <CalendarDays className="h-6 w-6 text-[#2C7A9C]" />
        {tx(language, 'Temporada y orden de reserva', 'Season and booking order')}
      </h2>
      <ul className="space-y-2.5">
        {[
          tx(language, 'Temporada austral: de noviembre a marzo. Diciembre y enero son temporada alta; noviembre y marzo, hombros con mejor precio y fauna distinta.', 'Austral season: November to March. December and January are high season; November and March are shoulders with better prices and different wildlife.'),
          tx(language, 'Reserva primero lo escaso: expedición antártica, refugios y campings de Torres del Paine, y transbordadores con vehículo en la Carretera Austral.', 'Book scarce items first: Antarctic expedition, Torres del Paine refuges and campsites, and vehicle ferries on the Carretera Austral.'),
          tx(language, 'Después, vuelos internos y alojamiento en ciudades base: Ushuaia, El Calafate, Puerto Natales, Bariloche o Puerto Varas.', 'Then domestic flights and stays in base towns: Ushuaia, El Calafate, Puerto Natales, Bariloche or Puerto Varas.'),
          tx(language, 'Deja margen antes de embarcar a la Antártida: llegar a Ushuaia o Punta Arenas el mismo día es el error más caro del viaje austral.', 'Leave a buffer before embarking for Antarctica: arriving in Ushuaia or Punta Arenas the same day is the costliest mistake of the southern journey.'),
          tx(language, 'Excursiones, coche y material se cierran al final, cuando el itinerario ya no se mueve.', 'Tours, car and gear come last, once the itinerary no longer moves.'),
        ].map((item) => (
          <li key={item} className="rounded-2xl border border-stone-200 bg-white p-4 leading-relaxed text-stone-700">{item}</li>
        ))}
      </ul>
    </section>

    <section className="space-y-4">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        <Bus className="h-6 w-6 text-[#2C7A9C]" />
        {tx(language, 'Itinerarios y siguientes pasos', 'Itineraries and next steps')}
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { page: 'itinerarios' as PageId, icon: <MapPin className="h-5 w-5" />, title: tx(language, 'Itinerarios Patagonia', 'Patagonia itineraries'), text: tx(language, 'Rutas de 7, 14 y 21 días con distancias reales.', '7, 14 and 21-day routes with real distances.') },
          { page: 'antartida-itinerarios' as PageId, icon: <Compass className="h-5 w-5" />, title: tx(language, 'Patagonia + Antártida', 'Patagonia + Antarctica'), text: tx(language, 'Combinados de 14, 21 y 28 días con margen de embarque.', 'Combined 14, 21 and 28-day trips with embarkation buffer.') },
          { page: 'reservas' as PageId, icon: <Ticket className="h-5 w-5" />, title: tx(language, 'Reservas', 'Bookings'), text: tx(language, 'Tours, hoteles, balsas, coches y expediciones en un lugar.', 'Tours, hotels, ferries, cars and expeditions in one place.') },
        ].map((card) => (
          <button key={card.page} onClick={() => onNavigate(card.page)} className="cursor-pointer rounded-3xl border border-stone-200 bg-white p-6 text-left hover:border-[#142B1F]">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#142B1F] text-[#D4A373]">{card.icon}</span>
            <span className="mt-3 block font-serif text-lg font-bold text-stone-900">{card.title}</span>
            <span className="mt-1 block text-sm leading-relaxed text-stone-600">{card.text}</span>
          </button>
        ))}
      </div>
      <p className="flex items-center gap-2 text-sm text-stone-500">
        <Plane className="h-4 w-4" />
        {tx(language, '¿Viajas en solitario o buscas last-minute? Revisa los pilares de decisión antártica antes de reservar.', 'Travelling solo or hunting last-minute berths? Check the Antarctica decision pillars before booking.')}
      </p>
      <div className="flex flex-wrap gap-3">
        <button onClick={() => onNavigate('antartida-solo-sin-suplemento')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
          {tx(language, 'Antártida en solitario sin suplemento', 'Solo Antarctica without the supplement')}
        </button>
        <button onClick={() => onNavigate('antartida-drake-vs-aerocrucero')} className="cursor-pointer text-sm font-semibold text-[#2C7A9C] underline">
          {tx(language, 'Drake o aerocrucero', 'Drake or fly-cruise')}
        </button>
      </div>
    </section>

    <DestinationIndex language={language} onNavigate={onNavigate} />
    <Transparency language={language} onNavigate={onNavigate} />
  </div>
);

export const PlatformView: React.FC<Props> = ({ page, language, onNavigate }) => {
  if (typeof page === 'string' && page.startsWith('destino-guia:')) {
    const guide = destinationGuide(page.slice('destino-guia:'.length));
    if (guide) return <DestinationGuideView guide={guide} language={language} onNavigate={onNavigate} />;
  }
  if (page === 'material-equipaje') return <GearHub page={page} language={language} onNavigate={onNavigate} />;
  if (page === 'planificador') return <PlannerHub page={page} language={language} onNavigate={onNavigate} />;
  return <BookingsHub page={page} language={language} onNavigate={onNavigate} />;
};


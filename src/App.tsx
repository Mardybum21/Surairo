import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { detailRoutePath, detailSeoFor, destinationRoutePath, destinationSeoFor, parsePath, routePath, seoFor, type DetailKind } from './seo/routes';
import {
  PageId,
  Destination,
  Accommodation,
  Activity,
  Article,
  Language,
  Currency,
  CookieConsentPreferences,
} from './types';
import {
  DESTINATIONS,
  ACCOMMODATIONS,
  ACTIVITIES,
  ARTICLES,
} from './data/patagoniaData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieConsentModal } from './components/CookieConsentModal';
import { getStoredCookieConsent, trackEvent, initGoogleAnalytics } from './services/analyticsService';

// Code-splitting: cada vista (y el admin/mapa/modales) se carga bajo demanda
// para reducir el bundle inicial. Firebase también se importa dinámicamente.
const lazyView = <T extends Record<string, React.ComponentType<any>>, K extends keyof T>(
  loader: () => Promise<T>, name: K,
) => lazy(() => loader().then((m) => ({ default: m[name] })));
const HomeView = lazyView(() => import('./components/views/HomeView'), 'HomeView');
const DestinationsView = lazyView(() => import('./components/views/DestinationsView'), 'DestinationsView');
const AccommodationsView = lazyView(() => import('./components/views/AccommodationsView'), 'AccommodationsView');
const ActivitiesView = lazyView(() => import('./components/views/ActivitiesView'), 'ActivitiesView');
const ItinerariesView = lazyView(() => import('./components/views/ItinerariesView'), 'ItinerariesView');
const ArticlesView = lazyView(() => import('./components/views/ArticlesView'), 'ArticlesView');
const AntarcticaView = lazyView(() => import('./components/views/AntarcticaView'), 'AntarcticaView');
const SeoGuideView = lazyView(() => import('./components/views/SeoGuideView'), 'SeoGuideView');
const ProviderView = lazyView(() => import('./components/views/ProviderView'), 'ProviderView');
const ContactView = lazyView(() => import('./components/views/ContactView'), 'ContactView');
const MapView = lazyView(() => import('./components/views/MapView'), 'MapView');
const PoliticaPrivacidadView = lazyView(() => import('./components/views/PoliticaPrivacidadView'), 'PoliticaPrivacidadView');
const PoliticaCookiesView = lazyView(() => import('./components/views/PoliticaCookiesView'), 'PoliticaCookiesView');
const AvisoLegalView = lazyView(() => import('./components/views/AvisoLegalView'), 'AvisoLegalView');
const TransparenciaAfiliacionView = lazyView(() => import('./components/views/TransparenciaAfiliacionView'), 'TransparenciaAfiliacionView');
const DestinationModal = lazyView(() => import('./components/DestinationModal'), 'DestinationModal');
const AccommodationModal = lazyView(() => import('./components/AccommodationModal'), 'AccommodationModal');
const ActivityModal = lazyView(() => import('./components/ActivityModal'), 'ActivityModal');
const ArticleModal = lazyView(() => import('./components/ArticleModal'), 'ArticleModal');
const AdminLogin = lazyView(() => import('./components/admin/AdminLogin'), 'AdminLogin');
const AdminDashboard = lazyView(() => import('./components/admin/AdminDashboard'), 'AdminDashboard');

export default function App() {
  const initialRoute = typeof window !== 'undefined' ? parsePath(window.location.pathname) : null;
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#admin') return 'admin';
    return initialRoute?.page ?? 'inicio';
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [liveAccommodations, setLiveAccommodations] = useState<Accommodation[]>(ACCOMMODATIONS);
  const [liveActivities, setLiveActivities] = useState<Activity[]>(ACTIVITIES);

  const [language, setLanguage] = useState<Language>(() => {
    if (initialRoute) return initialRoute.language;
    try {
      return (localStorage.getItem('surario_lang') as Language) || 'es';
    } catch {
      return 'es';
    }
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    try {
      return (localStorage.getItem('surario_curr') as Currency) || 'USD';
    } catch {
      return 'USD';
    }
  });

  const [cookieConsent, setCookieConsent] = useState<CookieConsentPreferences>(getStoredCookieConsent);
  const [isCookiePreferencesOpen, setIsCookiePreferencesOpen] = useState(false);

  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(() =>
    initialRoute?.destinationId ? DESTINATIONS.find((d) => d.id === initialRoute.destinationId) ?? null : null,
  );
  const [selectedAccommodation, setSelectedAccommodation] = useState<Accommodation | null>(() =>
    initialRoute?.detailKind === 'accommodation' ? ACCOMMODATIONS.find((a) => a.id === initialRoute.detailId) ?? null : null,
  );
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(() =>
    initialRoute?.detailKind === 'activity' ? ACTIVITIES.find((a) => a.id === initialRoute.detailId) ?? null : null,
  );
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(() =>
    initialRoute?.detailKind === 'article' ? ARTICLES.find((a) => a.id === initialRoute.detailId) ?? null : null,
  );
  const [searchDestinationId, setSearchDestinationId] = useState<string>('todos');

  const lastTrackedPageRef = useRef<string | null>(null);

  // Initialize GA4, Google Consent Mode, and Firebase health check on application bootstrap
  useEffect(() => {
    initGoogleAnalytics();
  }, []);

  // Listen to Firebase Auth state for the administrator
  useEffect(() => {
    if (currentPage !== 'admin') return;
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;
    import('./services/authService')
      .then((m) => {
        if (cancelled) return;
        unsubscribe = m.subscribeToAuthChanges((state) => setIsAdminAuthenticated(state.isAdmin));
      })
      .catch(() => {});
    return () => { cancelled = true; unsubscribe?.(); };
  }, [currentPage]);

  // Fetch live published listings from Firestore, with fallback to patagoniaData
  useEffect(() => {
    let cancelled = false;
    import('./services/dataService')
      .then((m) => {
        if (cancelled) return;
        m.getLiveAccommodations(ACCOMMODATIONS).then((v) => { if (!cancelled) setLiveAccommodations(v); });
        m.getLiveActivities(ACTIVITIES).then((v) => { if (!cancelled) setLiveActivities(v); });
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [currentPage]);

  // Routing real: /es, /en, /es/destinos, /en/destinations, ... y /admin.
  // popstate/hashchange sincronizan página e idioma con la URL.
  useEffect(() => {
    const handleUrlRoute = () => {
      if (window.location.hash === '#admin') {
        setCurrentPage('admin');
        return;
      }
      const parsed = parsePath(window.location.pathname);
      if (parsed) {
        setCurrentPage(parsed.page);
        if (parsed.page !== 'admin') setLanguage(parsed.language);
        setSelectedDestination(
          parsed.destinationId ? DESTINATIONS.find((d) => d.id === parsed.destinationId) ?? null : null,
        );
        setSelectedAccommodation(parsed.detailKind === 'accommodation' ? ACCOMMODATIONS.find((a) => a.id === parsed.detailId) ?? null : null);
        setSelectedActivity(parsed.detailKind === 'activity' ? ACTIVITIES.find((a) => a.id === parsed.detailId) ?? null : null);
        setSelectedArticle(parsed.detailKind === 'article' ? ARTICLES.find((a) => a.id === parsed.detailId) ?? null : null);
      }
    };
    window.addEventListener('popstate', handleUrlRoute);
    window.addEventListener('hashchange', handleUrlRoute);
    return () => {
      window.removeEventListener('popstate', handleUrlRoute);
      window.removeEventListener('hashchange', handleUrlRoute);
    };
  }, []);

  // Sync language with HTML tag, document title, and SEO meta
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('surario_lang', language);
    } catch {
      // ignore
    }
    if (currentPage === 'admin') {
      document.title = 'SURARIO — Panel de Administración';
      return;
    }

    const destinationSeo = selectedDestination ? destinationSeoFor(selectedDestination.id) : undefined;
    const detailSeo = selectedAccommodation ? detailSeoFor('accommodation', selectedAccommodation.id)
      : selectedActivity ? detailSeoFor('activity', selectedActivity.id)
      : selectedArticle ? detailSeoFor('article', selectedArticle.id) : undefined;
    const seo = detailSeo ?? destinationSeo ?? seoFor(currentPage, language);
    if (seo) {
      document.title = seo.title[language];
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', seo.description[language]);
    }
  }, [language, currentPage, selectedDestination, selectedAccommodation, selectedActivity, selectedArticle]);

  const handleLanguageChange = (newLang: Language) => {
    if (newLang === language) return;
    setLanguage(newLang);
    if (currentPage !== 'admin') {
      window.history.pushState(null, '', selectedAccommodation
        ? detailRoutePath('accommodation', selectedAccommodation.id, newLang)
        : selectedActivity
          ? detailRoutePath('activity', selectedActivity.id, newLang)
          : selectedArticle
            ? detailRoutePath('article', selectedArticle.id, newLang)
            : selectedDestination
              ? destinationRoutePath(selectedDestination.id, newLang)
              : routePath(currentPage, newLang));
    }
    trackEvent('language_changed', { language: newLang, previous_language: language });
  };

  const handleCurrencyChange = (newCurr: Currency) => {
    if (newCurr === currency) return;
    setCurrency(newCurr);
    try {
      localStorage.setItem('surario_curr', newCurr);
    } catch {
      // ignore
    }
    trackEvent('currency_changed', { currency: newCurr, previous_currency: currency });
  };

  // Track page navigation (deduplicated: only fires when currentPage genuinely transitions)
  useEffect(() => {
    if (lastTrackedPageRef.current === currentPage) return;
    lastTrackedPageRef.current = currentPage;

    if (currentPage !== 'admin') {
      trackEvent('page_view', {
        page_title: `SURARIO — ${currentPage}`,
        page_location: typeof window !== 'undefined' ? window.location.href : '',
        page_path: routePath(currentPage, language),
        page_id: currentPage,
        language,
      });
    }
  }, [currentPage]);

  // Handle ESC key to close any active modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDestination(null);
        setSelectedAccommodation(null);
        setSelectedActivity(null);
        setSelectedArticle(null);
        setIsCookiePreferencesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openDestination = (dest: Destination) => {
    setSelectedDestination(dest);
    const target = destinationRoutePath(dest.id, language);
    if (window.location.pathname !== target) window.history.pushState(null, '', target);
  };

  const closeDestination = () => {
    setSelectedDestination(null);
    const target = routePath('destinos', language);
    if (window.location.pathname !== target) window.history.pushState(null, '', target);
  };

  const openDetail = (kind: DetailKind, id: string) => {
    const target = detailRoutePath(kind, id, language);
    if (window.location.pathname !== target) window.history.pushState(null, '', target);
  };
  const openAccommodation = (acc: Accommodation) => { setSelectedAccommodation(acc); openDetail('accommodation', acc.id); };
  const openActivity = (act: Activity) => { setSelectedActivity(act); openDetail('activity', act.id); };
  const openArticle = (art: Article) => { setSelectedArticle(art); openDetail('article', art.id); };
  const closeDetail = (kind: DetailKind) => {
    if (kind === 'accommodation') setSelectedAccommodation(null);
    if (kind === 'activity') setSelectedActivity(null);
    if (kind === 'article') setSelectedArticle(null);
    const hub: PageId = kind === 'accommodation' ? 'alojamientos' : kind === 'activity' ? 'excursiones' : 'guias';
    setCurrentPage(hub);
    const target = routePath(hub, language);
    if (window.location.pathname !== target) window.history.pushState(null, '', target);
  };

  const handleNavigate = (page: PageId) => {
    setSelectedDestination(null);
    setSelectedAccommodation(null);
    setSelectedActivity(null);
    setSelectedArticle(null);
    setCurrentPage(page);
    const target = routePath(page, language);
    if (window.location.pathname !== target || window.location.hash) {
      window.history.pushState(null, '', target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (destinationId: string, category: string) => {
    setSearchDestinationId(destinationId);
    trackEvent('search', {
      search_term: destinationId === 'todos' ? 'todos' : destinationId,
      destination_id: destinationId,
      category,
    });

    if (category === 'destinos') {
      if (destinationId !== 'todos') {
        const dest = DESTINATIONS.find((d) => d.id === destinationId);
        if (dest) {
          openDestination(dest);
          return;
        }
      }
      handleNavigate('destinos');
    } else if (category === 'alojamientos') {
      handleNavigate('alojamientos');
    } else if (category === 'excursiones') {
      handleNavigate('excursiones');
    } else if (category === 'itinerarios') {
      handleNavigate('itinerarios');
    } else {
      if (destinationId !== 'todos') {
        const dest = DESTINATIONS.find((d) => d.id === destinationId);
        if (dest) {
          openDestination(dest);
          return;
        }
      }
      handleNavigate('destinos');
    }
  };

  /* ==============================================================
   * ADMIN PORTAL VIEW (STANDALONE SECURE WORKSPACE)
   * ============================================================== */
  if (currentPage === 'admin') {
    if (isAdminAuthenticated) {
      return (
        <Suspense fallback={null}>
        <AdminDashboard
          onBackToPublic={() => handleNavigate('inicio')}
          language={language}
        />
        </Suspense>
      );
    }

    return (
      <Suspense fallback={null}>
      <AdminLogin
        onLoginSuccess={() => {
          setIsAdminAuthenticated(true);
        }}
        onBackToPublic={() => handleNavigate('inicio')}
      />
      </Suspense>
    );
  }

  /* ==============================================================
   * PUBLIC PORTAL VIEW
   * ============================================================== */
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900 selection:bg-[#142B1F] selection:text-white font-sans">
      
      {/* Top Header */}
      <Header
        currentPage={currentPage}
        language={language}
        currency={currency}
        onNavigate={handleNavigate}
        onLanguageChange={handleLanguageChange}
        onCurrencyChange={handleCurrencyChange}
        onSelectDestinationById={(id) => {
          const dest = DESTINATIONS.find((d) => d.id === id);
          if (dest) openDestination(dest);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        <Suspense fallback={null}>
        {currentPage === 'inicio' && (
          <HomeView
            language={language}
            currency={currency}
            onNavigate={handleNavigate}
            onSelectDestination={openDestination}
            onSelectAccommodation={openAccommodation}
            onSelectActivity={openActivity}
            onSelectArticle={openArticle}
            onSearch={handleSearch}
          />
        )}

        {currentPage === 'destinos' && (
          <DestinationsView
            onSelectDestination={openDestination}
            initialFilter={searchDestinationId}
            language={language}
          />
        )}

        {currentPage === 'mapa' && (
          <MapView
            language={language}
            onSelectDestination={openDestination}
            onNavigateToPlanner={() => handleNavigate('itinerarios')}
          />
        )}

        {currentPage === 'alojamientos' && (
          <AccommodationsView
            onSelectAccommodation={openAccommodation}
            initialDestinationFilter={searchDestinationId}
            language={language}
            currency={currency}
            accommodations={liveAccommodations}
          />
        )}

        {currentPage === 'excursiones' && (
          <ActivitiesView
            onSelectActivity={openActivity}
            initialDestinationFilter={searchDestinationId}
            language={language}
            currency={currency}
            activities={liveActivities}
          />
        )}

        {currentPage === 'itinerarios' && (
          <ItinerariesView language={language} currency={currency} />
        )}

        {currentPage === 'guias' && (
          <ArticlesView language={language} onSelectArticle={openArticle} onNavigate={handleNavigate} />
        )}

        {currentPage.startsWith('antartida') && (
          <AntarcticaView page={currentPage as never} language={language} onNavigate={handleNavigate} />
        )}

        {currentPage.startsWith('guia-') && (
          <SeoGuideView page={currentPage as never} language={language} onNavigate={handleNavigate} />
        )}

        {currentPage === 'proveedores' && <ProviderView language={language} />}

        {currentPage === 'contacto-creditos' && <ContactView language={language} />}

        {currentPage === 'politica-privacidad' && (
          <PoliticaPrivacidadView onNavigate={handleNavigate} />
        )}

        {currentPage === 'politica-cookies' && (
          <PoliticaCookiesView
            onNavigate={handleNavigate}
            onOpenCookieSettings={() => setIsCookiePreferencesOpen(true)}
          />
        )}

        {currentPage === 'aviso-legal' && (
          <AvisoLegalView onNavigate={handleNavigate} />
        )}

        {currentPage === 'transparencia-afiliacion' && (
          <TransparenciaAfiliacionView onNavigate={handleNavigate} />
        )}
        </Suspense>
      </main>

      {/* Footer */}
      <Footer
        language={language}
        onNavigate={handleNavigate}
        onOpenCookieSettings={() => setIsCookiePreferencesOpen(true)}
      />

      {/* Cookie Consent Banner and Preferences Modal */}
      <CookieConsentModal
        preferences={cookieConsent}
        language={language}
        onUpdatePreferences={setCookieConsent}
        isOpenPreferencesModal={isCookiePreferencesOpen}
        onClosePreferencesModal={() => setIsCookiePreferencesOpen(false)}
        onNavigateToPolicy={() => handleNavigate('politica-cookies')}
      />

      {/* Modals for Deep Direct Details */}
      <Suspense fallback={null}>
      <DestinationModal
        destination={selectedDestination}
        accommodations={liveAccommodations}
        activities={liveActivities}
        language={language}
        onClose={closeDestination}
        onSelectAccommodation={(acc) => {
          setSelectedDestination(null);
          openAccommodation(acc);
        }}
        onSelectActivity={(act) => {
          setSelectedDestination(null);
          openActivity(act);
        }}
        onNavigate={handleNavigate}
      />

      <AccommodationModal
        accommodation={selectedAccommodation}
        language={language}
        currency={currency}
        onClose={() => closeDetail('accommodation')}
      />

      <ActivityModal
        activity={selectedActivity}
        language={language}
        currency={currency}
        onClose={() => closeDetail('activity')}
      />

      <ArticleModal
        article={selectedArticle}
        language={language}
        onClose={() => closeDetail('article')}
      />
      </Suspense>

    </div>
  );
}

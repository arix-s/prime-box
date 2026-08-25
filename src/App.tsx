import React, { useState, useEffect, Suspense, lazy } from 'react';
import { MediaItem, MatchItem, Episode, Season } from './types';
import { useSpatialNav } from './hooks/useSpatialNav';
import { useWatchHistory } from './hooks/useWatchHistory';
import { useSettings } from './hooks/useSettings';
import { translations } from './translations';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { SplashScreen } from './components/SplashScreen';
import { TelegramModal } from './components/TelegramModal';
import { PrimeBoxLogo } from './components/PrimeBoxLogo';
import { HomePage } from './pages/HomePage';
import { TvRemoteGuide } from './components/TvRemoteGuide';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Send } from 'lucide-react';

// Lazy loaded heavy view modules for optimum mobile memory and fast bundle execution
const MoviesPage = lazy(() => import('./pages/MoviesPage').then(m => ({ default: m.MoviesPage })));
const SeriesPage = lazy(() => import('./pages/SeriesPage').then(m => ({ default: m.SeriesPage })));
const MatchesPage = lazy(() => import('./pages/MatchesPage').then(m => ({ default: m.MatchesPage })));
const SearchPage = lazy(() => import('./pages/SearchPage').then(m => ({ default: m.SearchPage })));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage').then(m => ({ default: m.FavoritesPage })));
const SettingsPage = lazy(() => import('./pages/SettingsPage').then(m => ({ default: m.SettingsPage })));
const DetailsPage = lazy(() => import('./pages/DetailsPage').then(m => ({ default: m.DetailsPage })));
const WatchPage = lazy(() => import('./pages/WatchPage').then(m => ({ default: m.WatchPage })));
const MatchDetailsModal = lazy(() => import('./components/MatchDetailsModal').then(m => ({ default: m.MatchDetailsModal })));

// Lightweight fallback loader
const PageLoader = () => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
      <div className="w-10 h-10 rounded-full border-3 border-red-600/20 border-t-red-600 animate-spin" />
      <span className="text-xs font-bold text-gray-400 font-heading animate-pulse">{t.loading}</span>
    </div>
  );
};

export default function App() {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  // Splash Screen State
  const [showSplash, setShowSplash] = useState(true);

  // Telegram Join Modal State
  const [showTelegramModal, setShowTelegramModal] = useState(false);

  // Navigation tabs: 'home' | 'movies' | 'series' | 'matches' | 'search' | 'favorites' | 'settings'
  const [activeTab, setActiveTab] = useState<string>('home');

  // Selected media for detailed view
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  // Active playing media for dedicated theater watch page
  const [watchingMedia, setWatchingMedia] = useState<{
    item: MediaItem;
    episode?: Episode;
    season?: Season;
  } | null>(null);

  // Selected match for live modal
  const [selectedMatch, setSelectedMatch] = useState<MatchItem | null>(null);

  // TV Navigation state
  const [isTvMode, setIsTvMode] = useState(false);

  // Local storage persistence for Favorites and Watch History
  const {
    favorites,
    watchHistory,
    addFavorite,
    removeFavorite,
    isFavorite,
    saveProgress,
    clearHistory,
  } = useWatchHistory();

  // Handle splash completion and open telegram modal
  const handleSplashFinish = () => {
    setShowSplash(false);
    // Show Telegram Modal shortly after splash screen dismisses
    const hasSeenModal = sessionStorage.getItem('primebox_telegram_seen');
    if (!hasSeenModal) {
      setTimeout(() => {
        setShowTelegramModal(true);
      }, 400);
    }
  };

  const handleCloseTelegramModal = () => {
    setShowTelegramModal(false);
    sessionStorage.setItem('primebox_telegram_seen', 'true');
  };

  // Handle Smart TV remote spatial navigation
  const handleTvBack = () => {
    if (showTelegramModal) {
      setShowTelegramModal(false);
      return;
    }
    if (selectedMatch) {
      setSelectedMatch(null);
      return;
    }
    if (watchingMedia) {
      if (selectedMedia) {
        setWatchingMedia(null);
      } else {
        setSelectedMedia(watchingMedia.item);
        setWatchingMedia(null);
      }
      return;
    }
    if (selectedMedia) {
      setSelectedMedia(null);
      return;
    }
    if (activeTab !== 'home') {
      setActiveTab('home');
      return;
    }
  };

  useSpatialNav({
    enabled: isTvMode,
    onBack: handleTvBack,
  });

  // Toggle favorite helper
  const handleToggleFavorite = (item: MediaItem) => {
    if (isFavorite(item.id)) {
      removeFavorite(item.id);
    } else {
      addFavorite(item);
    }
  };

  // Navigate helper
  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    setSelectedMedia(null);
    setWatchingMedia(null);
    setSelectedMatch(null);
  };

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, selectedMedia, watchingMedia]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] flex flex-col font-sans selection:bg-red-600 selection:text-white relative pb-16 md:pb-0">
      {/* 0. Splash Screen on initial load */}
      {showSplash && <SplashScreen onFinish={handleSplashFinish} />}

      {/* 0.1 Telegram Join Modal */}
      <TelegramModal
        isOpen={showTelegramModal}
        onClose={handleCloseTelegramModal}
        telegramUrl="https://t.me/airx4"
      />

      {/* Ambient background glow / vignette */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/20 via-[#050505]/0 to-[#050505]" />

      {/* 1. Header Navigation Bar */}
      <Header
        activeTab={activeTab}
        currentTab={activeTab}
        onSelectTab={handleNavigate}
        onNavigate={handleNavigate}
        onOpenSearch={() => handleNavigate('search')}
        isTvMode={isTvMode}
        onToggleTvMode={() => setIsTvMode(!isTvMode)}
        favoritesCount={favorites.length}
      />

      {/* 2. Main Content Area */}
      <main className="flex-1 pb-12 sm:pb-16 relative z-10">
        <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            {/* Watch Theater View */}
          {watchingMedia ? (
            <WatchPage
              item={watchingMedia.item}
              initialEpisode={watchingMedia.episode}
              initialSeason={watchingMedia.season}
              onBackToDetails={() => {
                if (selectedMedia) {
                  setWatchingMedia(null);
                } else {
                  setSelectedMedia(watchingMedia.item);
                  setWatchingMedia(null);
                }
              }}
              onSaveProgress={saveProgress}
            />
          ) : selectedMedia ? (
            /* Media Details View */
            <DetailsPage
              item={selectedMedia}
              onWatch={(item, episode, season) => {
                setWatchingMedia({ item, episode, season });
              }}
              onBack={() => setSelectedMedia(null)}
              onToggleFavorite={handleToggleFavorite}
              isFav={isFavorite(selectedMedia.id)}
            />
          ) : (
            /* Primary Tabs Views */
            <>
              {activeTab === 'home' && (
                <HomePage
                  onSelectMedia={(item) => setSelectedMedia(item)}
                  onWatchMedia={(item) => setWatchingMedia({ item })}
                  onSelectMatch={(match) => setSelectedMatch(match)}
                  onWatchMatch={(match) => setSelectedMatch(match)}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={isFavorite}
                  onNavigateTab={handleNavigate}
                  continueWatchingList={watchHistory}
                />
              )}

              {activeTab === 'movies' && (
                <MoviesPage
                  onSelectMovie={(item) => setSelectedMedia(item)}
                  onQuickWatch={(item) => setWatchingMedia({ item })}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={isFavorite}
                />
              )}

              {activeTab === 'series' && (
                <SeriesPage
                  onSelectSeries={(item) => setSelectedMedia(item)}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={isFavorite}
                />
              )}

              {activeTab === 'matches' && (
                <MatchesPage
                  onSelectMatch={(match) => setSelectedMatch(match)}
                  onWatchMatch={(match) => setSelectedMatch(match)}
                />
              )}

              {activeTab === 'search' && (
                <SearchPage
                  onSelectMedia={(item) => setSelectedMedia(item)}
                  onQuickWatch={(item) => setWatchingMedia({ item })}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={isFavorite}
                />
              )}

              {activeTab === 'favorites' && (
                <FavoritesPage
                  favorites={favorites}
                  watchHistory={watchHistory}
                  onSelectMedia={(item) => setSelectedMedia(item)}
                  onQuickWatch={(item) => setWatchingMedia({ item })}
                  onToggleFavorite={handleToggleFavorite}
                  onClearHistory={clearHistory}
                  isFavorite={isFavorite}
                  onNavigateHome={() => handleNavigate('home')}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsPage
                  isTvMode={isTvMode}
                  onToggleTvMode={() => setIsTvMode(!isTvMode)}
                  favoritesCount={favorites.length}
                  watchHistoryCount={watchHistory.length}
                  onClearHistory={clearHistory}
                  onNavigateTab={handleNavigate}
                />
              )}
            </>
          )}
        </Suspense>
      </ErrorBoundary>
    </main>

      {/* 3. Match Details & Live Video Modal */}
      {selectedMatch && (
        <Suspense fallback={null}>
          <MatchDetailsModal
            match={selectedMatch}
            onClose={() => setSelectedMatch(null)}
          />
        </Suspense>
      )}

      {/* 4. TV Remote Guide Indicator */}
      <TvRemoteGuide
        isVisible={isTvMode}
        onExit={() => setIsTvMode(false)}
      />

      {/* 5. Mobile Bottom Navigation Bar (Hidden during splash screen and full theater watch) */}
      {!showSplash && !watchingMedia && (
        <BottomNav
          activeTab={activeTab}
          onSelectTab={handleNavigate}
        />
      )}

      {/* 6. Cinematic Global Footer */}
      <footer className="bg-[#080808] border-t border-white/5 py-8 sm:py-12 px-4 sm:px-6 lg:px-8 mt-auto relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-center md:text-start">
          {/* Brand Info */}
          <div className="space-y-2 max-w-sm">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <PrimeBoxLogo size="sm" />
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              {t.footerDesc}
            </p>
            <div className="pt-1">
              <a
                href="https://t.me/airx4"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 text-red-300 hover:text-white text-xs font-bold transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t.footerTelegram}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-gray-300 font-bold">
            <button
              onClick={() => handleNavigate('home')}
              className="hover:text-red-400 transition-colors cursor-pointer"
            >
              {t.home}
            </button>
            <button
              onClick={() => handleNavigate('movies')}
              className="hover:text-red-400 transition-colors cursor-pointer"
            >
              {t.movies}
            </button>
            <button
              onClick={() => handleNavigate('series')}
              className="hover:text-red-400 transition-colors cursor-pointer"
            >
              {t.series}
            </button>
            <button
              onClick={() => handleNavigate('matches')}
              className="hover:text-red-400 transition-colors cursor-pointer"
            >
              {t.matches}
            </button>
            <button
              onClick={() => handleNavigate('search')}
              className="hover:text-red-400 transition-colors cursor-pointer"
            >
              {t.searchAll}
            </button>
            <button
              onClick={() => handleNavigate('settings')}
              className="hover:text-red-400 transition-colors cursor-pointer"
            >
              {t.settings}
            </button>
          </div>

          {/* Copyright & TV notice */}
          <div className="text-xs text-gray-400 space-y-1 text-center md:text-end">
            <p>© {new Date().getFullYear()} {t.appName}. {t.footerRights}</p>
            <p className="text-[11px] text-gray-400">
              {t.footerCompatibility}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

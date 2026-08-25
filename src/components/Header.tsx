import React from 'react';
import { Film, Clapperboard, Tv, Search, Bookmark, Settings, ArrowUpDown } from 'lucide-react';
import { PrimeBoxLogo } from './PrimeBoxLogo';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface HeaderProps {
  activeTab: string;
  currentTab?: string;
  onSelectTab: (tab: string) => void;
  onNavigate?: (tab: string) => void;
  onOpenSearch: () => void;
  isTvMode: boolean;
  onToggleTvMode: () => void;
  favoritesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onOpenSearch,
  isTvMode,
  onToggleTvMode,
  favoritesCount,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  const navItems = [
    { id: 'home', label: t.home, icon: null },
    { id: 'movies', label: t.movies, icon: Film },
    { id: 'series', label: t.series, icon: Clapperboard },
    { id: 'matches', label: t.matches, icon: Tv },
    { id: 'favorites', label: t.favorites, icon: Bookmark, badge: favoritesCount },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
          {/* Logo Brand */}
          <div
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2 cursor-pointer select-none shrink-0 group active:scale-95 transition-transform"
          >
            <PrimeBoxLogo size="sm" />
          </div>

          {/* Desktop/Tablet Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => onSelectTab(item.id)}
                  data-tv-focus="true"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs lg:text-sm font-bold transition-all cursor-pointer relative ${
                    isActive
                      ? 'bg-red-600/15 text-red-400 border border-red-500/30 shadow-sm'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4 shrink-0" />}
                  <span>{item.label}</span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-mono flex items-center justify-center font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Actions Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger Button */}
            <button
              id="header-search-btn"
              onClick={onOpenSearch}
              data-tv-focus="true"
              aria-label={t.search}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 text-xs font-semibold transition-all cursor-pointer"
            >
              <Search className="w-4 h-4 text-red-500" />
              <span className="hidden sm:inline text-gray-400">{t.searchPlaceholder.slice(0, 18)}...</span>
            </button>

            {/* Smart TV Remote Mode Toggle */}
            <button
              id="header-tv-mode-btn"
              onClick={onToggleTvMode}
              data-tv-focus="true"
              aria-label="Smart TV Mode"
              title={settings.language === 'ar' ? 'وضع الشاشات والريموت' : 'Smart TV & Remote Mode'}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isTvMode
                  ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-600/30'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10'
              }`}
            >
              <Tv className="w-4 h-4" />
            </button>

            {/* Settings Quick Icon */}
            <button
              id="header-settings-btn"
              onClick={() => onSelectTab('settings')}
              data-tv-focus="true"
              aria-label={t.settings}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-600/30'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10'
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

import React from 'react';
import {
  Home,
  Film,
  Clapperboard,
  Tv,
  Search,
  Bookmark,
  Settings,
  Send,
  Radio,
  ExternalLink
} from 'lucide-react';
import { PrimeBoxLogo } from './PrimeBoxLogo';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface SideNavProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onOpenSearch: () => void;
  onOpenTelegram: () => void;
  favoritesCount: number;
  isTvMode: boolean;
  onToggleTvMode: () => void;
}

export const SideNav: React.FC<SideNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenSearch,
  onOpenTelegram,
  favoritesCount,
  isTvMode,
  onToggleTvMode,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';

  const navItems = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'movies', label: t.movies, icon: Film },
    { id: 'series', label: t.series, icon: Clapperboard },
    { id: 'matches', label: t.matches, icon: Radio },
    { id: 'search', label: t.search, icon: Search, isAction: true },
    { id: 'favorites', label: t.favorites, icon: Bookmark, badge: favoritesCount },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  return (
    <aside
      aria-label="Sidebar Navigation"
      className={`hidden md:flex flex-col justify-between fixed top-0 bottom-0 z-40 bg-[#070707]/95 backdrop-blur-2xl border-white/5 transition-all duration-300 w-20 lg:w-64 py-5 px-3 select-none ${
        isRtl ? 'right-0 border-l' : 'left-0 border-r'
      }`}
    >
      {/* Top: Brand Logo */}
      <div className="space-y-6">
        <div
          onClick={() => onSelectTab('home')}
          className="flex items-center justify-center lg:justify-start gap-3 cursor-pointer group px-2 py-1 transition-transform active:scale-95"
        >
          <PrimeBoxLogo size="sm" showText={false} />
          <div className="hidden lg:flex flex-col">
            <span className="text-base font-black text-white tracking-wider font-heading flex items-center gap-1">
              PRIME<span className="text-red-500">BOX</span>
            </span>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest -mt-1">
              CINEMA TV
            </span>
          </div>
        </div>

        {/* Navigation Items List */}
        <nav className="space-y-1.5 pt-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                id={`sidenav-${item.id}`}
                onClick={() => {
                  if (item.isAction && item.id === 'search') {
                    onOpenSearch();
                  } else {
                    onSelectTab(item.id);
                  }
                }}
                data-tv-focus="true"
                title={item.label}
                className={`w-full flex items-center justify-center lg:justify-start gap-3.5 px-3.5 py-3 rounded-2xl text-xs lg:text-sm font-bold transition-all cursor-pointer group relative ${
                  isActive
                    ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-xl shadow-red-600/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? 'stroke-[2.5] text-white' : 'text-gray-400 group-hover:text-red-400'
                  }`}
                />

                <span className="hidden lg:inline truncate">
                  {item.label}
                </span>

                {/* Badge Count for Favorites */}
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`shrink-0 ml-auto px-2 py-0.5 rounded-full text-[10px] font-mono font-black ${
                      isActive
                        ? 'bg-black/40 text-white'
                        : 'bg-red-600/20 text-red-400 border border-red-500/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                {/* Active Indicator Accent Line on Start Side */}
                {isActive && (
                  <div
                    className={`hidden lg:block absolute top-2 bottom-2 w-1 rounded-full bg-white ${
                      isRtl ? 'right-1' : 'left-1'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Telegram & TV Mode Actions */}
      <div className="space-y-2 pt-4 border-t border-white/5">
        {/* Telegram Modal Trigger Button */}
        <button
          id="sidenav-telegram-btn"
          onClick={onOpenTelegram}
          data-tv-focus="true"
          className="w-full flex items-center justify-center lg:justify-start gap-3 px-3 py-2.5 rounded-2xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 hover:text-sky-300 border border-sky-500/20 text-xs font-bold transition-all cursor-pointer group"
          title={t.joinTelegram}
        >
          <Send className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
          <span className="hidden lg:inline truncate">{t.telegramChannel}</span>
          <ExternalLink className="hidden lg:inline w-3 h-3 ml-auto opacity-70" />
        </button>

        {/* TV Remote Mode Toggle Button */}
        <button
          id="sidenav-tvmode-btn"
          onClick={onToggleTvMode}
          data-tv-focus="true"
          className={`w-full flex items-center justify-center lg:justify-start gap-3 px-3 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer border ${
            isTvMode
              ? 'bg-red-600 text-white border-red-400 shadow-lg shadow-red-600/30'
              : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/5'
          }`}
          title="Smart TV Mode"
        >
          <Tv className="w-4 h-4 shrink-0" />
          <span className="hidden lg:inline truncate">{isTvMode ? t.smartTvActive : t.smartTvMode}</span>
        </button>
      </div>
    </aside>
  );
};

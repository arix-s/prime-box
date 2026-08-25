import React from 'react';
import { Home, Film, Clapperboard, Tv, Search, Settings } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface BottomNavProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  const navItems = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'movies', label: t.movies, icon: Film },
    { id: 'series', label: t.series, icon: Clapperboard },
    { id: 'matches', label: t.matches, icon: Tv },
    { id: 'search', label: t.search, icon: Search },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#070707]/95 backdrop-blur-2xl border-t border-white/10 px-2 py-1.5 shadow-2xl">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
                isActive
                  ? 'text-red-500 scale-105'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className={`text-[10px] mt-0.5 font-bold ${isActive ? 'text-red-400' : 'text-gray-400'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Bookmark, Clock, Trash2, Play } from 'lucide-react';
import { MediaItem } from '../types';
import { MovieCard } from '../components/MovieCard';
import { SeriesCard } from '../components/SeriesCard';
import { EmptyState } from '../components/EmptyState';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface FavoritesPageProps {
  favorites: MediaItem[];
  watchHistory: any[];
  onSelectMedia: (item: MediaItem) => void;
  onQuickWatch: (item: MediaItem) => void;
  onToggleFavorite: (item: MediaItem) => void;
  onClearHistory: () => void;
  isFavorite: (id: string) => boolean;
  onNavigateHome: () => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  favorites,
  watchHistory,
  onSelectMedia,
  onQuickWatch,
  onToggleFavorite,
  onClearHistory,
  isFavorite,
  onNavigateHome,
}) => {
  const [activeTab, setActiveTab] = useState<'favorites' | 'history'>('favorites');
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white font-heading">
              {t.myLibraryAndHistory}
            </h1>
            <p className="text-xs sm:text-sm text-gray-400">
              {t.myLibrarySubtitle}
            </p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-2 bg-[#0a0a0a] p-1.5 rounded-2xl border border-white/10 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('favorites')}
            data-tv-focus="true"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'favorites'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{t.favorites} ({favorites.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            data-tv-focus="true"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'history'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{t.watchHistory} ({watchHistory.length})</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Favorites List */}
      {activeTab === 'favorites' && (
        <div>
          {favorites.length === 0 ? (
            <EmptyState
              title={t.emptyFavoritesTitle}
              message={t.emptyFavoritesDesc}
              actionLabel={t.home}
              onAction={onNavigateHome}
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-5">
              {favorites.map((item) =>
                item.type === 'series' ? (
                  <SeriesCard
                    key={item.id}
                    item={item}
                    onSelect={onSelectMedia}
                    onToggleFavorite={onToggleFavorite}
                    isFav={isFavorite(item.id)}
                  />
                ) : (
                  <MovieCard
                    key={item.id}
                    item={item}
                    onSelect={onSelectMedia}
                    onQuickWatch={onQuickWatch}
                    onToggleFavorite={onToggleFavorite}
                    isFav={isFavorite(item.id)}
                  />
                )
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Watch History */}
      {activeTab === 'history' && (
        <div className="space-y-6">
          {watchHistory.length > 0 && (
            <div className="flex justify-end">
              <button
                onClick={onClearHistory}
                data-tv-focus="true"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600/15 hover:bg-red-600/25 text-red-400 text-xs font-bold border border-red-500/30 transition-all cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>{t.clearHistory}</span>
              </button>
            </div>
          )}

          {watchHistory.length === 0 ? (
            <EmptyState
              title={t.emptyHistoryTitle}
              message={t.emptyHistoryDesc}
              actionLabel={t.home}
              onAction={onNavigateHome}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {watchHistory.map((item) => (
                <div
                  key={item.mediaId}
                  onClick={() => onQuickWatch(item as any)}
                  data-tv-focus="true"
                  className="group relative cursor-pointer rounded-2xl overflow-hidden bg-[#121212] border border-white/5 hover:border-red-500/40 transition-all p-3 space-y-3"
                >
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#1a1a1a]">
                    <img
                      src={item.poster}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/40">
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="absolute bottom-0 inset-x-0 h-1.5 bg-black/70">
                      <div
                        className="h-full bg-gradient-to-r from-red-600 to-rose-500"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.round(
                              (item.progressSeconds / (item.durationSeconds || 1)) * 100
                            )
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono">
                      <span>{item.episodeTitle || t.movie}</span>
                      <span>
                        {Math.round((item.progressSeconds / 60) || 0)} / {Math.round((item.durationSeconds / 60) || 0)} {t.minute}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

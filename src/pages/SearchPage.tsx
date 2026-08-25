import React, { useState, useEffect, useRef } from 'react';
import { Search, Film, Tv, Sparkles, X, Flame } from 'lucide-react';
import { MediaItem } from '../types';
import { apiService } from '../services/apiService';
import { MovieCard } from '../components/MovieCard';
import { SeriesCard } from '../components/SeriesCard';
import { GridSkeleton } from '../components/LoadingSkeleton';
import { EmptyState } from '../components/EmptyState';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface SearchPageProps {
  onSelectMedia: (item: MediaItem) => void;
  onQuickWatch: (item: MediaItem) => void;
  onToggleFavorite: (item: MediaItem) => void;
  isFavorite: (id: string) => boolean;
}

const POPULAR_SEARCHES = [
  'Avatar',
  'Batman',
  'Game of Thrones',
  'Dune',
  'Anime',
  'Ramadan 2026',
  'Breaking Bad',
  'Action'
];

export const SearchPage: React.FC<SearchPageProps> = ({
  onSelectMedia,
  onQuickWatch,
  onToggleFavorite,
  isFavorite,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MediaItem[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'movie' | 'series'>('all');
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const executeSearch = async (searchTerm: string) => {
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      setResults([]);
      setHasSearched(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    setHasSearched(true);

    try {
      const response = await apiService.search(trimmed);
      const items = Array.isArray(response)
        ? response
        : (response && Array.isArray(response.results) ? response.results : []);
      setResults(items);
    } catch (err) {
      console.error('Search failed', err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (query.trim().length > 1) {
      debounceTimerRef.current = setTimeout(() => {
        executeSearch(query);
      }, 400);
    } else if (!query.trim()) {
      setResults([]);
      setHasSearched(false);
    }

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [query]);

  const filteredResults = results.filter((item) => {
    if (filterType === 'movie') return item.type === 'movie';
    if (filterType === 'series') return item.type === 'series';
    return true;
  });

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Search Input Bar */}
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="relative flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            autoFocus
            data-tv-focus="true"
            className={`w-full py-3.5 sm:py-4 rounded-2xl bg-[#0e0e0e] text-white placeholder-gray-500 border border-white/10 focus:border-red-600 focus:ring-2 focus:ring-red-600/30 text-sm sm:text-base font-medium transition-all shadow-2xl outline-none ${
              isRtl ? 'pr-12 pl-12' : 'pl-12 pr-12'
            }`}
          />

          <div className={`absolute text-gray-400 pointer-events-none ${isRtl ? 'right-4' : 'left-4'}`}>
            <Search className="w-5 h-5" />
          </div>

          {query && (
            <button
              onClick={() => {
                setQuery('');
                setResults([]);
                setHasSearched(false);
              }}
              data-tv-focus="true"
              className={`absolute p-1 rounded-full text-gray-400 hover:text-white bg-white/10 transition-colors cursor-pointer ${
                isRtl ? 'left-4' : 'right-4'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Popular / Trending Badges */}
        {!hasSearched && (
          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
              <Flame className="w-3.5 h-3.5 text-red-500" />
              <span>{t.trendingSearches}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  data-tv-focus="true"
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#121212] hover:bg-red-600/20 text-gray-300 hover:text-red-300 border border-white/5 hover:border-red-500/30 transition-all cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Filter Tabs (when results exist) */}
      {hasSearched && results.length > 0 && (
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <span className="text-xs sm:text-sm font-bold text-gray-300">
            {`${t.searchResults} (${filteredResults.length})`}
          </span>

          <div className="flex items-center gap-2 bg-[#0e0e0e] p-1 rounded-xl border border-white/5">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === 'all' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {t.all}
            </button>
            <button
              onClick={() => setFilterType('movie')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === 'movie' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {t.movies}
            </button>
            <button
              onClick={() => setFilterType('series')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === 'series' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {t.series}
            </button>
          </div>
        </div>
      )}

      {/* Search Content Display */}
      {loading ? (
        <GridSkeleton count={12} />
      ) : hasSearched && filteredResults.length === 0 ? (
        <EmptyState
          title={t.noResultsFound}
          message={t.noResultsDesc}
          actionLabel={t.clearSearch}
          onAction={() => {
            setQuery('');
            setHasSearched(false);
          }}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-5">
          {filteredResults.map((item) =>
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
  );
};

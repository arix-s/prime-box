import React, { useEffect, useState } from 'react';
import { Film, ChevronRight, ChevronLeft } from 'lucide-react';
import { MediaItem } from '../types';
import { apiService } from '../services/apiService';
import { MovieCard } from '../components/MovieCard';
import { GridSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface MoviesPageProps {
  onSelectMovie: (movie: MediaItem) => void;
  onQuickWatch: (movie: MediaItem) => void;
  onToggleFavorite: (movie: MediaItem) => void;
  isFavorite: (id: string) => boolean;
}

const MOVIE_CATEGORIES = [
  { labelAr: 'الكل (الأحدث)', labelEn: 'All (Latest)', labelEs: 'Todos (Novedades)', value: 'الكل' },
  { labelAr: 'أفلام أجنبية', labelEn: 'Hollywood / Foreign', labelEs: 'Películas Extranjeras', value: 'أفلام أجنبية' },
  { labelAr: 'أفلام عربية', labelEn: 'Arabic Movies', labelEs: 'Películas Árabes', value: 'أفلام عربية' },
  { labelAr: 'أفلام تركية', labelEn: 'Turkish Movies', labelEs: 'Películas Turcas', value: 'أفلام تركية' },
  { labelAr: 'أفلام هندية', labelEn: 'Bollywood / Indian', labelEs: 'Películas Indias', value: 'أفلام هندية' },
  { labelAr: 'أفلام آسيوية', labelEn: 'Asian Movies', labelEs: 'Películas Asiáticas', value: 'أفلام آسيوية' },
  { labelAr: 'أفلام أنمي', labelEn: 'Anime Movies', labelEs: 'Películas de Anime', value: 'أفلام أنمي' },
  { labelAr: 'مسرحيات عربية', labelEn: 'Theatrical Plays', labelEs: 'Obras de Teatro', value: 'مسرحيات عربية' },
  { labelAr: 'عروض مصارعة', labelEn: 'WWE Wrestling', labelEs: 'Lucha WWE', value: 'عروض مصارعة' },
];

export const MoviesPage: React.FC<MoviesPageProps> = ({
  onSelectMovie,
  onQuickWatch,
  onToggleFavorite,
  isFavorite,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';

  const [movies, setMovies] = useState<MediaItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [sortBy, setSortBy] = useState('latest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = async (page = 1, category = selectedCategory, sort = sortBy) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getMovies(page, category, sort);
      setMovies(res.data || []);
      setCurrentPage(res.page);
      setTotalPages(res.totalPages || 1);
    } catch (err: any) {
      console.error('Movies fetch failed', err);
      setError(err.message || 'تعذر تحميل الأفلام حالياً');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(currentPage, selectedCategory, sortBy);
  }, [currentPage, selectedCategory, sortBy]);

  const handleCategoryChange = (categoryVal: string) => {
    setSelectedCategory(categoryVal);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4 sm:pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-red-700 via-red-600 to-rose-500 flex items-center justify-center text-white shadow-lg shadow-red-600/30 shrink-0">
            <Film className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white font-heading">
              {t.movies}
            </h1>
            <p className="text-[11px] sm:text-xs text-gray-400">
              {settings.language === 'ar'
                ? 'أقوى مكتبة سينمائية مترجمة ومدبلجة بجودة 1080p عالية الدقة'
                : 'Premium movie catalog with multi-servers and Full HD 1080p streaming'}
            </p>
          </div>
        </div>

        {/* Sort selector */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-[#121212] p-1 rounded-xl border border-white/5">
          <span className="text-[11px] font-bold text-gray-400 px-2">
            {settings.language === 'ar' ? 'الترتيب:' : 'Sort:'}
          </span>
          <button
            onClick={() => setSortBy('latest')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              sortBy === 'latest' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            {settings.language === 'ar' ? 'الأحدث' : 'Latest'}
          </button>
          <button
            onClick={() => setSortBy('rating')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              sortBy === 'rating' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            {t.rating}
          </button>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2">
        {MOVIE_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.value;
          const label = settings.language === 'ar' ? cat.labelAr : (settings.language === 'es' ? cat.labelEs : cat.labelEn);
          return (
            <button
              key={cat.value}
              onClick={() => handleCategoryChange(cat.value)}
              data-tv-focus="true"
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-600/30'
                  : 'bg-[#101010] text-gray-300 border-white/5 hover:bg-white/5'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Movies Grid */}
      {loading ? (
        <GridSkeleton count={12} />
      ) : error ? (
        <ErrorState message={error} onRetry={() => fetchMovies(currentPage)} />
      ) : movies.length === 0 ? (
        <EmptyState
          title={settings.language === 'ar' ? 'لم يتم العثور على أفلام' : 'No movies found'}
          message={settings.language === 'ar' ? 'لا توجد أفلام في هذا التصنيف حالياً، يرجى اختيار تصنيف آخر.' : 'No movies available in this category.'}
          actionLabel={t.allGenres}
          onAction={() => handleCategoryChange('الكل')}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-5">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              item={movie}
              onSelect={onSelectMovie}
              onQuickWatch={onQuickWatch}
              onToggleFavorite={onToggleFavorite}
              isFav={isFavorite(movie.id)}
            />
          ))}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-6 pb-4">
          <button
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            data-tv-focus="true"
            className="flex items-center gap-1 px-4 py-2 rounded-xl bg-[#121212] border border-white/5 text-xs font-bold text-gray-300 disabled:opacity-30 hover:bg-white/10 transition-all cursor-pointer"
          >
            {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span>{settings.language === 'ar' ? 'السابق' : 'Previous'}</span>
          </button>

          <span className="text-xs font-mono font-bold text-gray-400 px-3">
            {currentPage} / {totalPages}
          </span>

          <button
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            data-tv-focus="true"
            className="flex items-center gap-1 px-4 py-2 rounded-xl bg-[#121212] border border-white/5 text-xs font-bold text-gray-300 disabled:opacity-30 hover:bg-white/10 transition-all cursor-pointer"
          >
            <span>{settings.language === 'ar' ? 'التالي' : 'Next'}</span>
            {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      )}
    </div>
  );
};

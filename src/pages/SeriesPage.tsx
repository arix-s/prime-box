import React, { useEffect, useState } from 'react';
import { Tv, ChevronRight, ChevronLeft } from 'lucide-react';
import { MediaItem } from '../types';
import { apiService } from '../services/apiService';
import { SeriesCard } from '../components/SeriesCard';
import { GridSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface SeriesPageProps {
  onSelectSeries: (series: MediaItem) => void;
  onToggleFavorite: (series: MediaItem) => void;
  isFavorite: (id: string) => boolean;
}

const SERIES_CATEGORIES = [
  { labelAr: 'الكل (الأحدث)', labelEn: 'All (Latest)', labelEs: 'Todos (Novedades)', value: 'الكل' },
  { labelAr: 'مسلسلات أجنبية', labelEn: 'Global / Hollywood', labelEs: 'Series Extranjeras', value: 'مسلسلات أجنبية' },
  { labelAr: 'مسلسلات عربية', labelEn: 'Arabic Series', labelEs: 'Series Árabes', value: 'مسلسلات عربية' },
  { labelAr: 'مسلسلات تركية', labelEn: 'Turkish Drama', labelEs: 'Series Turcas', value: 'مسلسلات تركية' },
  { labelAr: 'مسلسلات رمضان 2026', labelEn: 'Ramadan 2026', labelEs: 'Especial Ramadán', value: 'مسلسلات رمضان 2026' },
  { labelAr: 'مسلسلات هندية', labelEn: 'Indian Series', labelEs: 'Series Indias', value: 'مسلسلات هندية' },
  { labelAr: 'مسلسلات آسيوية', labelEn: 'Asian Drama', labelEs: 'Series Asiáticas', value: 'مسلسلات آسيوية' },
  { labelAr: 'مسلسلات أنمي', labelEn: 'Anime Shows', labelEs: 'Series Anime', value: 'مسلسلات أنمي' },
  { labelAr: 'مسلسلات مدبلجة', labelEn: 'Dubbed Series', labelEs: 'Series Dobladas', value: 'مسلسلات مدبلجة' },
];

export const SeriesPage: React.FC<SeriesPageProps> = ({
  onSelectSeries,
  onToggleFavorite,
  isFavorite,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';

  const [seriesList, setSeriesList] = useState<MediaItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [sortBy, setSortBy] = useState('latest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSeries = async (page = 1, category = selectedCategory, sort = sortBy) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getSeries(page, category, sort);
      setSeriesList(res.data || []);
      setCurrentPage(res.page);
      setTotalPages(res.totalPages || 1);
    } catch (err: any) {
      console.error('Series fetch failed', err);
      setError(err.message || 'تعذر تحميل المسلسلات حالياً');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeries(currentPage, selectedCategory, sortBy);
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
            <Tv className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white font-heading">
              {t.series}
            </h1>
            <p className="text-[11px] sm:text-xs text-gray-400">
              {settings.language === 'ar'
                ? 'مواسم وحلقات كاملة مترجمة ومدبلجة بسيرفرات فائقة السرعة'
                : 'Complete seasons and episodes with HD fast playback and translations'}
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
        {SERIES_CATEGORIES.map((cat) => {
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

      {/* Series Grid */}
      {loading ? (
        <GridSkeleton count={12} />
      ) : error ? (
        <ErrorState message={error} onRetry={() => fetchSeries(currentPage)} />
      ) : seriesList.length === 0 ? (
        <EmptyState
          title={settings.language === 'ar' ? 'لم يتم العثور على مسلسلات' : 'No series found'}
          message={settings.language === 'ar' ? 'لا توجد مسلسلات في هذا التصنيف حالياً، يرجى اختيار تصنيف آخر.' : 'No TV series in this category.'}
          actionLabel={t.allGenres}
          onAction={() => handleCategoryChange('الكل')}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-5">
          {seriesList.map((series) => (
            <SeriesCard
              key={series.id}
              item={series}
              onSelect={onSelectSeries}
              onToggleFavorite={onToggleFavorite}
              isFav={isFavorite(series.id)}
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

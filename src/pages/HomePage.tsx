import React, { useEffect, useState } from 'react';
import {
  Film,
  Tv,
  Radio,
  Sparkles,
  Play,
  Clock,
  ChevronLeft,
  ChevronRight,
  Moon,
  Compass,
  Zap,
  Globe
} from 'lucide-react';
import { MediaItem, MatchItem } from '../types';
import { apiService } from '../services/apiService';
import { Hero } from '../components/Hero';
import { MediaRow } from '../components/MediaRow';
import { MatchTable } from '../components/MatchTable';
import { HeroSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/ErrorState';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface HomePageProps {
  onSelectMedia: (item: MediaItem) => void;
  onWatchMedia: (item: MediaItem) => void;
  onSelectMatch: (match: MatchItem) => void;
  onWatchMatch: (match: MatchItem) => void;
  onToggleFavorite: (item: MediaItem) => void;
  isFavorite: (id: string) => boolean;
  onNavigateTab: (tab: string) => void;
  continueWatchingList?: any[];
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectMedia,
  onWatchMedia,
  onSelectMatch,
  onWatchMatch,
  onToggleFavorite,
  isFavorite,
  onNavigateTab,
  continueWatchingList = [],
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';

  // State for different dynamic category sections
  const [foreignMovies, setForeignMovies] = useState<MediaItem[]>([]);
  const [arabicMovies, setArabicMovies] = useState<MediaItem[]>([]);
  const [foreignSeries, setForeignSeries] = useState<MediaItem[]>([]);
  const [ramadanSeries, setRamadanSeries] = useState<MediaItem[]>([]);
  const [turkishSeries, setTurkishSeries] = useState<MediaItem[]>([]);
  const [animeMedia, setAnimeMedia] = useState<MediaItem[]>([]);
  const [asianMedia, setAsianMedia] = useState<MediaItem[]>([]);
  const [matches, setMatches] = useState<MatchItem[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHomeData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [
        foreignMoviesRes,
        arabicMoviesRes,
        foreignSeriesRes,
        ramadanSeriesRes,
        turkishSeriesRes,
        animeRes,
        asianRes,
        matchesRes,
      ] = await Promise.allSettled([
        apiService.getMovies(1, 'أفلام أجنبية'),
        apiService.getMovies(1, 'أفلام عربية'),
        apiService.getSeries(1, 'مسلسلات أجنبية'),
        apiService.getSeries(1, 'مسلسلات رمضان 2026'),
        apiService.getSeries(1, 'مسلسلات تركية'),
        apiService.getMovies(1, 'أفلام أنمي'),
        apiService.getMovies(1, 'أفلام هندية'),
        apiService.getEvents(),
      ]);

      if (foreignMoviesRes.status === 'fulfilled') {
        setForeignMovies(foreignMoviesRes.value.data || []);
      }
      if (arabicMoviesRes.status === 'fulfilled') {
        setArabicMovies(arabicMoviesRes.value.data || []);
      }
      if (foreignSeriesRes.status === 'fulfilled') {
        setForeignSeries(foreignSeriesRes.value.data || []);
      }
      if (ramadanSeriesRes.status === 'fulfilled') {
        setRamadanSeries(ramadanSeriesRes.value.data || []);
      }
      if (turkishSeriesRes.status === 'fulfilled') {
        setTurkishSeries(turkishSeriesRes.value.data || []);
      }
      if (animeRes.status === 'fulfilled') {
        setAnimeMedia(animeRes.value.data || []);
      }
      if (asianRes.status === 'fulfilled') {
        setAsianMedia(asianRes.value.data || []);
      }
      if (matchesRes.status === 'fulfilled') {
        setMatches(matchesRes.value || []);
      }
    } catch (err: any) {
      console.error('Failed to load home categories', err);
      setError(err.message || 'تعذر تحميل أقسام الصفحة الرئيسية');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHomeData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <HeroSkeleton />
        <div className="space-y-4">
          <div className="h-6 w-48 bg-white/10 rounded-md animate-pulse" />
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="w-[180px] shrink-0 aspect-[2/3] bg-white/5 rounded-2xl animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (
    error &&
    foreignMovies.length === 0 &&
    foreignSeries.length === 0 &&
    matches.length === 0
  ) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <ErrorState message={error} onRetry={loadHomeData} />
      </div>
    );
  }

  // Find high-profile featured hero items for dynamic slider
  const featuredItems = [
    ...(foreignMovies.slice(0, 2)),
    ...(ramadanSeries.slice(0, 2)),
    ...(arabicMovies.slice(0, 2)),
    ...(foreignSeries.slice(0, 2))
  ].filter(Boolean);

  const featuredItem = featuredItems[0] || foreignMovies[0] || ramadanSeries[0];
  const liveMatches = matches.filter((m) => m.status === 'live');

  return (
    <div className="space-y-8 sm:space-y-12 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-4">
      {/* 1. Compact Cinematic Hero Slider */}
      {featuredItem && (
        <Hero
          item={featuredItem}
          items={featuredItems}
          onWatch={onWatchMedia}
          onDetails={onSelectMedia}
          onToggleFavorite={onToggleFavorite}
          isFav={isFavorite(featuredItem.id)}
        />
      )}

      {/* 2. Continue Watching (if items exist) */}
      {continueWatchingList.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-lg sm:text-2xl font-black text-white font-heading flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-red-500" />
              <span>{settings.language === 'ar' ? 'متابعة المشاهدة' : (settings.language === 'es' ? 'Continuar Viendo' : 'Continue Watching')}</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 overflow-x-auto scrollbar-none py-2 px-1">
            {continueWatchingList.map((item) => (
              <div
                key={item.mediaId}
                onClick={() => onWatchMedia(item as any)}
                data-tv-focus="true"
                tabIndex={0}
                className="group relative cursor-pointer rounded-2xl overflow-hidden bg-[#121212] border border-white/5 hover:border-red-500/50 transition-all p-2.5 space-y-2 w-[220px] shrink-0"
              >
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#181818]">
                  <img
                    src={item.poster}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/40">
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                    </div>
                  </div>
                  {/* Progress bar */}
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
                <h4 className="text-xs font-bold text-gray-200 truncate">{item.title}</h4>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Live Matches Section */}
      {matches.length > 0 && (
        <section className="space-y-4 bg-gradient-to-b from-[#141414]/90 to-[#0c0c0c]/80 border border-red-950/40 rounded-3xl p-5 sm:p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400">
                <Radio className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-2xl font-black text-white font-heading">
                    {t.matches}
                  </h2>
                  {liveMatches.length > 0 && (
                    <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-600/20 text-red-400 border border-red-500/30 text-xs font-bold animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                      {liveMatches.length} {t.liveNow}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 hidden sm:block">
                  {settings.language === 'ar'
                    ? 'مشاهدة حية لمباريات الدوريات الكبرى وسيرفرات فائقة السرعة'
                    : (settings.language === 'es'
                      ? 'Transmisión en vivo de las mejores ligas con servidores rápidos'
                      : 'Live streaming for top tournaments with high-speed direct cloud servers')}
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigateTab('matches')}
              data-tv-focus="true"
              className="flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-red-300 transition-colors bg-red-600/10 px-3.5 py-2 rounded-xl border border-red-500/20 cursor-pointer"
            >
              <span>{settings.language === 'ar' ? 'جدول المباريات الكامل' : (settings.language === 'es' ? 'Ver Todos los Partidos' : 'All Matches')}</span>
              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          <MatchTable
            matches={matches.slice(0, 4)}
            onSelectMatch={onSelectMatch}
            onWatchMatch={onWatchMatch}
          />
        </section>
      )}

      {/* 4. Dynamic Section: Latest Foreign Movies */}
      <MediaRow
        title={settings.language === 'ar' ? 'أحدث الأفلام الأجنبية' : (settings.language === 'es' ? 'Últimas Películas Internacionales' : 'Latest Hollywood & Global Movies')}
        subtitle={settings.language === 'ar' ? 'أقوى أفلام هوليوود والسينما العالمية بجودة فائقة 1080p' : (settings.language === 'es' ? 'Las mejores películas de estreno en 1080p' : 'Top blockbuster movies in Full HD 1080p')}
        icon={Film}
        badge="1080p"
        badgeColor="bg-red-600/20 text-red-300 border-red-500/30"
        items={foreignMovies}
        onSelectMedia={onSelectMedia}
        onQuickWatch={onWatchMedia}
        onToggleFavorite={onToggleFavorite}
        isFavorite={isFavorite}
        onViewMore={() => onNavigateTab('movies')}
      />

      {/* 5. Dynamic Section: Arabic & Egyptian Movies */}
      <MediaRow
        title={settings.language === 'ar' ? 'الأفلام العربية الحصرية' : (settings.language === 'es' ? 'Películas Árabes Exclusivas' : 'Exclusive Arabic & Egyptian Cinema')}
        subtitle={settings.language === 'ar' ? 'أحدث أفلام السينما العربية والمصرية' : 'Latest Middle Eastern and Egyptian blockbusters'}
        icon={Sparkles}
        badge="PRIME"
        badgeColor="bg-rose-600/20 text-rose-300 border-rose-500/30"
        items={arabicMovies}
        onSelectMedia={onSelectMedia}
        onQuickWatch={onWatchMedia}
        onToggleFavorite={onToggleFavorite}
        isFavorite={isFavorite}
        onViewMore={() => onNavigateTab('movies')}
      />

      {/* 6. Dynamic Section: Latest Global Series */}
      <MediaRow
        title={settings.language === 'ar' ? 'أحدث المسلسلات العالمية' : (settings.language === 'es' ? 'Series Internacionales' : 'Trending TV Shows & Series')}
        subtitle={settings.language === 'ar' ? 'مواسم وحلقات كاملة بدقة عالية ومترجمة' : 'Complete seasons and episodes with high-speed streaming'}
        icon={Tv}
        badge="HD"
        badgeColor="bg-red-600/20 text-red-300 border-red-500/30"
        items={foreignSeries}
        onSelectMedia={onSelectMedia}
        onToggleFavorite={onToggleFavorite}
        isFavorite={isFavorite}
        onViewMore={() => onNavigateTab('series')}
      />

      {/* 7. Dynamic Section: Ramadan Specials */}
      <MediaRow
        title={settings.language === 'ar' ? 'مسلسلات رمضان 2026' : 'Ramadan 2026 TV Shows'}
        subtitle={settings.language === 'ar' ? 'أقوى الإنتاجات الرمضانية الدرامية والكوميدية الحصرية' : 'Exclusive Ramadan drama and comedy series'}
        icon={Moon}
        badge="2026"
        badgeColor="bg-red-600/20 text-red-300 border-red-500/30"
        items={ramadanSeries}
        onSelectMedia={onSelectMedia}
        onToggleFavorite={onToggleFavorite}
        isFavorite={isFavorite}
        onViewMore={() => onNavigateTab('series')}
      />

      {/* 8. Dynamic Section: Turkish Drama */}
      <MediaRow
        title={settings.language === 'ar' ? 'المسلسلات والدراما التركية' : (settings.language === 'es' ? 'Series y Dramas Turcos' : 'Turkish Series & Drama')}
        subtitle={settings.language === 'ar' ? 'أشهر المسلسلات التركية المترجمة والمدبلجة' : 'Top Turkish drama and romance series'}
        icon={Compass}
        badge="Drama"
        badgeColor="bg-red-950/40 text-red-300 border-red-500/30"
        items={turkishSeries}
        onSelectMedia={onSelectMedia}
        onToggleFavorite={onToggleFavorite}
        isFavorite={isFavorite}
        onViewMore={() => onNavigateTab('series')}
      />

      {/* 9. Dynamic Section: Anime & Animation */}
      <MediaRow
        title={settings.language === 'ar' ? 'أفلام ومسلسلات الأنمي والكرتون' : (settings.language === 'es' ? 'Anime y Animación' : 'Anime & Animation')}
        subtitle={settings.language === 'ar' ? 'مغامرات أنمي أسطورية وأفلام رسوم متحركة' : 'Legendary anime series and movies'}
        icon={Zap}
        badge="Anime"
        badgeColor="bg-red-600/20 text-red-300 border-red-500/30"
        items={animeMedia}
        onSelectMedia={onSelectMedia}
        onQuickWatch={onWatchMedia}
        onToggleFavorite={onToggleFavorite}
        isFavorite={isFavorite}
        onViewMore={() => onNavigateTab('movies')}
      />

      {/* 10. Dynamic Section: Indian & Asian Cinema */}
      <MediaRow
        title={settings.language === 'ar' ? 'السينما الهندية والآسيوية' : (settings.language === 'es' ? 'Cine Indio y Asiático' : 'Asian & Bollywood Cinema')}
        subtitle={settings.language === 'ar' ? 'أقوى أفلام الأكشن البوليوودية والآسيوية المترجمة' : 'Top Bollywood action, thrillers, and Asian cinema'}
        icon={Globe}
        badge="Bollywood"
        badgeColor="bg-rose-950/40 text-rose-300 border-rose-500/30"
        items={asianMedia}
        onSelectMedia={onSelectMedia}
        onQuickWatch={onWatchMedia}
        onToggleFavorite={onToggleFavorite}
        isFavorite={isFavorite}
        onViewMore={() => onNavigateTab('movies')}
      />
    </div>
  );
};

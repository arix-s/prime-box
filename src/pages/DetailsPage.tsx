import React, { useState, useEffect } from 'react';
import {
  Play,
  Star,
  Globe,
  User,
  Users,
  Bookmark,
  Check,
  ChevronRight,
  ChevronLeft,
  Tv,
  Film,
  Server,
  Download,
  ExternalLink,
} from 'lucide-react';
import { MediaItem, Episode, Season } from '../types';
import { EpisodeList } from '../components/EpisodeList';
import { apiService } from '../services/apiService';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface DetailsPageProps {
  item: MediaItem;
  onWatch: (item: MediaItem, episode?: Episode, season?: Season) => void;
  onBack: () => void;
  onToggleFavorite: (item: MediaItem) => void;
  isFav: boolean;
}

export const DetailsPage: React.FC<DetailsPageProps> = ({
  item,
  onWatch,
  onBack,
  onToggleFavorite,
  isFav,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';

  const [detailedItem, setDetailedItem] = useState<MediaItem>(item);
  const [loadingSeasons, setLoadingSeasons] = useState(false);

  const isSeries = detailedItem.type === 'series' || Boolean(detailedItem.series_slug || detailedItem.season_slug);

  // Fetch full details and seasons/episodes if series or if missing full info
  useEffect(() => {
    setDetailedItem(item);
    if (isSeries && (!item.seasons || item.seasons.length === 0)) {
      setLoadingSeasons(true);
      apiService.getDetails(item.id, item.series_slug, item.season_slug)
        .then((res) => {
          if (res) {
            setDetailedItem((prev) => ({
              ...prev,
              ...res,
              seasons: res.seasons || prev.seasons,
              downloadLinks: res.downloadLinks || prev.downloadLinks,
            }));
          }
        })
        .catch((err) => {
          console.warn('Failed to load series details', err);
        })
        .finally(() => {
          setLoadingSeasons(false);
        });
    }
  }, [item.id, item.series_slug, item.season_slug, isSeries]);

  return (
    <div className="space-y-6 sm:space-y-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Back Navigation Bar */}
      <div>
        <button
          onClick={onBack}
          data-tv-back="true"
          data-tv-focus="true"
          className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5 text-xs font-bold transition-all cursor-pointer"
        >
          {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          <span>{t.backToPrev}</span>
        </button>
      </div>

      {/* Hero Backdrop Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-[#0a0a0a] border border-red-950/40 min-h-[420px] flex flex-col md:flex-row items-end md:items-center p-5 sm:p-8 lg:p-12 gap-6 sm:gap-8 shadow-2xl">
        {/* Backdrop Image */}
        <img
          src={detailedItem.backdrop || detailedItem.poster}
          alt={detailedItem.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 filter blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/60 to-transparent" />

        {/* Poster Card */}
        <div className="relative z-10 w-36 sm:w-48 md:w-60 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/15 shrink-0 bg-[#141414] mx-auto md:mx-0">
          <img
            src={detailedItem.poster}
            alt={detailedItem.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800';
            }}
          />
        </div>

        {/* Info Column */}
        <div className="relative z-10 flex-1 space-y-3 sm:space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-extrabold flex items-center gap-1.5 ${
              isSeries
                ? 'bg-red-950/60 text-red-300 border border-red-500/40'
                : 'bg-red-600/30 text-red-300 border border-red-500/40'
            }`}>
              {isSeries ? <Tv className="w-3.5 h-3.5" /> : <Film className="w-3.5 h-3.5" />}
              <span>{isSeries ? t.tvSeries : t.movie}</span>
            </span>

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600/20 text-red-300 border border-red-500/30 text-xs font-bold">
              <Star className="w-3.5 h-3.5 fill-red-400 text-red-400" />
              <span>{typeof detailedItem.rating === 'number' ? detailedItem.rating.toFixed(1) : detailedItem.rating}</span>
            </div>

            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-gray-200 border border-white/10 text-xs font-bold">
              {detailedItem.year}
            </span>

            {detailedItem.quality && (
              <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-emerald-300 border border-emerald-500/30 text-xs font-bold font-mono">
                {detailedItem.quality}
              </span>
            )}
          </div>

          <h1 className="text-xl sm:text-3xl md:text-5xl font-black text-white font-heading leading-tight drop-shadow-md">
            {detailedItem.title}
          </h1>

          {detailedItem.originalTitle && (
            <p className="text-xs sm:text-sm text-gray-400 font-mono">{detailedItem.originalTitle}</p>
          )}

          {/* Genres Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {detailedItem.genres?.map((genre, idx) => (
              <span
                key={idx}
                className="text-xs text-gray-300 bg-white/5 border border-white/10 px-3 py-0.5 sm:py-1 rounded-xl backdrop-blur-sm"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Synopsis */}
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-3xl font-normal">
            {detailedItem.overview || t.overview}
          </p>

          {/* Cast & Director metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-gray-400">
            {detailedItem.director && (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-red-400 shrink-0" />
                <span>{t.director} <strong className="text-gray-200">{detailedItem.director}</strong></span>
              </div>
            )}
            {detailedItem.country && (
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-red-400 shrink-0" />
                <span>{t.country} <strong className="text-gray-200">{detailedItem.country}</strong></span>
              </div>
            )}
            {detailedItem.cast && detailedItem.cast.length > 0 && (
              <div className="flex items-center gap-2 sm:col-span-2">
                <Users className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="truncate">{t.cast} <strong className="text-gray-200">{detailedItem.cast.join('، ')}</strong></span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              onClick={() => onWatch(detailedItem)}
              data-tv-focus="true"
              className="flex items-center gap-2.5 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black text-sm sm:text-base shadow-2xl shadow-red-600/30 transition-all hover:scale-105 cursor-pointer"
            >
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
              <span>{isSeries ? t.watchEpisodes : t.watchNow}</span>
            </button>

            <button
              onClick={() => onToggleFavorite(detailedItem)}
              data-tv-focus="true"
              className={`flex items-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl border backdrop-blur-md text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                isFav
                  ? 'bg-red-600/20 text-red-300 border-red-500/40'
                  : 'bg-white/10 text-gray-200 border-white/20 hover:bg-white/20'
              }`}
            >
              {isFav ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              <span>{isFav ? t.inFavorites : t.addToList}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Series Episodes Section (if series) */}
      {isSeries && (
        <section className="space-y-4 sm:space-y-6 pt-2">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400">
                <Tv className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-2xl font-black text-white font-heading">
                  {t.episodes}
                </h2>
                <p className="text-xs text-gray-400">
                  {t.chooseEpisode}
                </p>
              </div>
            </div>

            {loadingSeasons && (
              <div className="flex items-center gap-2 text-xs text-red-400 font-bold animate-pulse">
                <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                <span>{t.loading}</span>
              </div>
            )}
          </div>

          {detailedItem.seasons && detailedItem.seasons.length > 0 ? (
            <EpisodeList
              seasons={detailedItem.seasons}
              onSelectEpisode={(ep, sn) => onWatch(detailedItem, ep, sn)}
            />
          ) : (
            <div className="p-8 text-center bg-[#0a0a0a] rounded-3xl border border-white/5 text-gray-400">
              {loadingSeasons
                ? t.loading
                : t.noEpisodesAvailable}
            </div>
          )}
        </section>
      )}

      {/* Download Links Section (if available) */}
      {detailedItem.downloadLinks && Array.isArray(detailedItem.downloadLinks) && detailedItem.downloadLinks.length > 0 && (
        <section className="bg-[#0a0a0a] rounded-3xl p-4 sm:p-6 border border-white/5 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-heading">
            <Download className="w-4 h-4 text-red-400" />
            <span>{t.downloads}</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {detailedItem.downloadLinks.map((dl: any, idx: number) => (
              <a
                key={idx}
                href={dl.url || dl.link || '#'}
                target="_blank"
                rel="noreferrer"
                data-tv-focus="true"
                className="p-3.5 rounded-2xl bg-[#141414] hover:bg-[#1c1c1c] border border-white/5 flex items-center justify-between group transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <Download className="w-4 h-4 text-red-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="text-xs font-bold text-gray-200 block">
                      {dl.quality || dl.server || `Server ${idx + 1}`}
                    </span>
                    {dl.size && <span className="text-[10px] text-gray-400 font-mono">{dl.size}</span>}
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-red-400 transition-colors" />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Available Streaming Servers Summary */}
      {detailedItem.streams && detailedItem.streams.length > 0 && (
        <section className="bg-[#0a0a0a] rounded-3xl p-4 sm:p-6 border border-white/5 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-heading">
            <Server className="w-4 h-4 text-red-400" />
            <span>{t.servers}</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {detailedItem.streams.map((s, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-[#141414] border border-white/5 flex items-center justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-gray-200 block">
                    {s.serverName || `Server ${idx + 1}`}
                  </span>
                  <span className="text-[11px] text-gray-400 font-mono block">
                    {s.quality || 'HD 1080p'}
                  </span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-500/50" />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

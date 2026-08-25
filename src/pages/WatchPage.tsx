import React, { useState, useEffect } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Tv,
  SkipForward,
  SkipBack,
  Star,
} from 'lucide-react';
import { MediaItem, Episode, Season, StreamSource } from '../types';
import { VideoPlayer } from '../components/VideoPlayer';
import { EpisodeList } from '../components/EpisodeList';
import { apiService } from '../services/apiService';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface WatchPageProps {
  item: MediaItem;
  initialEpisode?: Episode;
  initialSeason?: Season;
  onBackToDetails: () => void;
  onSaveProgress: (progress: {
    mediaId: string;
    type: 'movie' | 'series' | 'match';
    title: string;
    poster: string;
    backdrop?: string;
    seasonNumber?: number;
    episodeNumber?: number;
    progressSeconds: number;
    durationSeconds: number;
  }) => void;
}

export const WatchPage: React.FC<WatchPageProps> = ({
  item,
  initialEpisode,
  initialSeason,
  onBackToDetails,
  onSaveProgress,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';
  const isSeries = item.type === 'series';

  // State for active episode and season
  const [currentSeason, setCurrentSeason] = useState<Season | undefined>(
    initialSeason || item.seasons?.[0]
  );
  const [currentEpisode, setCurrentEpisode] = useState<Episode | undefined>(
    initialEpisode || item.seasons?.[0]?.episodes?.[0]
  );

  // Active Server index
  const [activeServerIndex, setActiveServerIndex] = useState(0);
  const [resolvedStreams, setResolvedStreams] = useState<StreamSource[]>([]);
  const [loadingStream, setLoadingStream] = useState(false);

  const activeRealId = isSeries
    ? (currentEpisode?.realid || currentEpisode?.id)
    : (item.realid || item.id);

  // Resolve live stream from API
  useEffect(() => {
    if (activeRealId) {
      setLoadingStream(true);
      apiService.getStream(String(activeRealId))
        .then((res) => {
          if (res && res.streams && res.streams.length > 0) {
            setResolvedStreams(res.streams);
            setActiveServerIndex(0);
          }
        })
        .catch((err) => {
          console.warn('Live stream resolve warning:', err);
        })
        .finally(() => {
          setLoadingStream(false);
        });
    }
  }, [activeRealId]);

  // Determine fallback or active streams
  const streams: StreamSource[] = resolvedStreams.length > 0
    ? resolvedStreams
    : (isSeries && currentEpisode?.streams && currentEpisode.streams.length > 0)
    ? currentEpisode.streams
    : (item.streams && item.streams.length > 0)
    ? item.streams
    : [
        {
          quality: 'PrimeBox Auto 1080p',
          url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
          serverName: 'Prime Cloud Server 1',
          type: 'hls',
          isDefault: true,
        }
      ];

  const handleEpisodeChange = (episode: Episode, season: Season) => {
    setCurrentEpisode(episode);
    setCurrentSeason(season);
    setActiveServerIndex(0);
  };

  const handleProgress = (progressSec: number, durationSec: number) => {
    if (progressSec > 5) {
      onSaveProgress({
        mediaId: isSeries ? `${item.id}-s${currentSeason?.seasonNumber || 1}-e${currentEpisode?.episodeNumber || 1}` : item.id,
        type: item.type,
        title: isSeries
          ? `${item.title} - ${t.season} ${currentSeason?.seasonNumber || 1} ${t.episode} ${currentEpisode?.episodeNumber || 1}`
          : item.title,
        poster: currentEpisode?.thumbnail || item.poster,
        backdrop: item.backdrop,
        seasonNumber: currentSeason?.seasonNumber,
        episodeNumber: currentEpisode?.episodeNumber,
        progressSeconds: Math.floor(progressSec),
        durationSeconds: Math.floor(durationSec),
      });
    }
  };

  // Next & Prev Episode logic
  const allEpisodesInSeason = currentSeason?.episodes || [];
  const currentEpIndex = allEpisodesInSeason.findIndex(e => String(e.id) === String(currentEpisode?.id));
  const hasNextEpisode = currentEpIndex >= 0 && currentEpIndex < allEpisodesInSeason.length - 1;
  const hasPrevEpisode = currentEpIndex > 0;

  const nextEpisode = hasNextEpisode ? allEpisodesInSeason[currentEpIndex + 1] : null;
  const prevEpisode = hasPrevEpisode ? allEpisodesInSeason[currentEpIndex - 1] : null;

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Top Header & Breadcrumbs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDetails}
            data-tv-back="true"
            data-tv-focus="true"
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5 text-xs font-bold transition-all cursor-pointer"
          >
            {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span>{t.backToDetails}</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400">
            <span>/</span>
            <span className="text-gray-200 font-bold">{item.title}</span>
            {isSeries && currentEpisode && (
              <>
                <span>/</span>
                <span className="text-red-400 font-bold">
                  {`${t.season} ${currentSeason?.seasonNumber || 1} • ${t.episode} ${currentEpisode.episodeNumber}`}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Next / Previous Episode Quick Controls (if series) */}
        {isSeries && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => prevEpisode && currentSeason && handleEpisodeChange(prevEpisode, currentSeason)}
              disabled={!hasPrevEpisode}
              data-tv-focus="true"
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none text-gray-200 text-xs font-bold border border-white/10 flex items-center gap-1 cursor-pointer"
            >
              {isRtl ? <SkipForward className="w-3.5 h-3.5" /> : <SkipBack className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{t.prevEpisode}</span>
            </button>

            <button
              onClick={() => nextEpisode && currentSeason && handleEpisodeChange(nextEpisode, currentSeason)}
              disabled={!hasNextEpisode}
              data-tv-focus="true"
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 disabled:opacity-30 disabled:pointer-events-none text-white text-xs font-bold shadow-lg shadow-red-600/25 flex items-center gap-1 cursor-pointer"
            >
              <span>{t.nextEpisode}</span>
              {isRtl ? <SkipBack className="w-3.5 h-3.5" /> : <SkipForward className="w-3.5 h-3.5" />}
            </button>
          </div>
        )}
      </div>

      {/* Main Video Player */}
      <VideoPlayer
        title={item.title}
        subtitle={
          isSeries && currentEpisode
            ? `${t.season} ${currentSeason?.seasonNumber || 1} • ${t.episode} ${currentEpisode.episodeNumber}: ${currentEpisode.title}`
            : `${item.year} • ${item.quality || 'HD 1080p'}`
        }
        sources={streams}
        activeSourceIndex={activeServerIndex}
        onSelectSource={(index) => setActiveServerIndex(index)}
        onProgress={handleProgress}
      />

      {/* Episode Selection Grid (if series) */}
      {isSeries && item.seasons && item.seasons.length > 0 && (
        <div className="space-y-4 sm:space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h3 className="text-base sm:text-lg font-black text-white font-heading flex items-center gap-2">
              <Tv className="w-5 h-5 text-red-500" />
              <span>{t.episodes}</span>
            </h3>
            <span className="text-xs text-gray-400">
              {t.chooseEpisode}
            </span>
          </div>

          <EpisodeList
            seasons={item.seasons}
            activeEpisodeId={currentEpisode?.id}
            onSelectEpisode={handleEpisodeChange}
          />
        </div>
      )}

      {/* Media Info Box */}
      <div className="bg-[#0a0a0a] rounded-3xl p-4 sm:p-6 border border-white/5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-black text-white font-heading">{item.title}</h2>
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-gray-400">
              <div className="flex items-center gap-1 text-red-400 font-bold">
                <Star className="w-3.5 h-3.5 fill-red-400" />
                <span>{item.rating}</span>
              </div>
              <span>•</span>
              <span>{item.year}</span>
              <span>•</span>
              <span>{item.quality}</span>
              <span>•</span>
              <span>{item.genres?.join('، ')}</span>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
          {isSeries && currentEpisode?.overview
            ? currentEpisode.overview
            : item.overview || t.overview}
        </p>
      </div>
    </div>
  );
};

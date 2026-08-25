import React, { useState, useEffect } from 'react';
import {
  Play,
  CheckCircle2,
  Clock,
  Flame,
  Check
} from 'lucide-react';
import { Season, Episode } from '../types';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface EpisodeListProps {
  seasons: Season[];
  activeEpisodeId?: string | number;
  onSelectEpisode: (episode: Episode, season: Season) => void;
  seriesId?: string;
}

interface EpisodeProgressData {
  progressSeconds: number;
  durationSeconds: number;
  percentage: number;
  completed: boolean;
  updatedAt: number;
}

export const EpisodeList: React.FC<EpisodeListProps> = ({
  seasons,
  activeEpisodeId,
  onSelectEpisode,
  seriesId = 'series',
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';
  const [selectedSeasonIndex, setSelectedSeasonIndex] = useState(0);

  // Read episode progress from localStorage
  const [progressMap, setProgressMap] = useState<Record<string, EpisodeProgressData>>(() => {
    try {
      const data = localStorage.getItem('primebox_episodes_progress');
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const handleStorageChange = () => {
      try {
        const data = localStorage.getItem('primebox_episodes_progress');
        if (data) setProgressMap(JSON.parse(data));
      } catch {}
    };

    window.addEventListener('storage', handleStorageChange);
    // Also periodic sync
    const interval = setInterval(handleStorageChange, 3000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  if (!seasons || seasons.length === 0) {
    return (
      <div className="p-8 text-center bg-[#0a0a0a] rounded-3xl border border-white/5 text-gray-400">
        {t.noEpisodesAvailable}
      </div>
    );
  }

  const currentSeason = seasons[selectedSeasonIndex] || seasons[0];
  const episodes = currentSeason.episodes || [];

  // Helper to get progress for specific episode
  const getEpisodeProgress = (episode: Episode) => {
    const key = `${seriesId}_s${currentSeason.seasonNumber || selectedSeasonIndex + 1}_e${episode.episodeNumber || episode.id}`;
    const altKey = `ep_${episode.id}`;
    return progressMap[key] || progressMap[altKey];
  };

  // Calculate season completion statistics
  const completedCount = episodes.filter((ep) => {
    const prog = getEpisodeProgress(ep);
    return prog && prog.completed;
  }).length;

  const totalCount = episodes.length;
  const seasonProgressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Seasons Selector Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {seasons.map((season, index) => {
          const isSelected = index === selectedSeasonIndex;
          const seasonTitle =
            season.title ||
            (settings.language === 'ar'
              ? `الموسم ${season.seasonNumber || index + 1}`
              : (settings.language === 'es'
                ? `Temporada ${season.seasonNumber || index + 1}`
                : `Season ${season.seasonNumber || index + 1}`));
          const count = season.episodes?.length || season.episodesCount || 0;

          return (
            <button
              key={season.seasonNumber || index}
              onClick={() => setSelectedSeasonIndex(index)}
              data-tv-focus="true"
              className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap transition-all flex items-center gap-2.5 cursor-pointer shadow-sm active:scale-95 ${
                isSelected
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-600/30 border border-red-400/40'
                  : 'bg-[#121212] hover:bg-white/10 text-gray-300 border border-white/5'
              }`}
            >
              <span>{seasonTitle}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  isSelected ? 'bg-black/30 text-white' : 'bg-black/60 text-gray-400'
                }`}
              >
                {count} {t.episodes}
              </span>
            </button>
          );
        })}
      </div>

      {/* Season Progress Summary Pill */}
      {totalCount > 0 && (
        <div className="flex items-center justify-between gap-4 bg-[#0d0d0d] border border-white/5 rounded-2xl px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span className="text-gray-300 font-bold">
              {completedCount} / {totalCount} {t.episodesCompleted}
            </span>
          </div>

          <div className="flex items-center gap-2.5 min-w-[120px] sm:min-w-[180px]">
            <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
                style={{ width: `${seasonProgressPercent}%` }}
              />
            </div>
            <span className="font-mono font-bold text-[11px] text-emerald-400">
              {seasonProgressPercent}%
            </span>
          </div>
        </div>
      )}

      {/* Episodes Button Grid (NO images, clean button with name & episode number + completion status) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3">
        {episodes.map((episode) => {
          const isActive = String(episode.id) === String(activeEpisodeId);
          const prog = getEpisodeProgress(episode);
          const isCompleted = prog?.completed || (prog?.percentage && prog.percentage >= 85);
          const isInProgress = !isCompleted && prog && prog.percentage > 5;

          return (
            <button
              key={episode.id}
              onClick={() => onSelectEpisode(episode, currentSeason)}
              data-tv-focus="true"
              tabIndex={0}
              id={`episode-btn-${episode.id}`}
              className={`group relative w-full text-start p-3 sm:p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between gap-2.5 active:scale-[0.98] ${
                isActive
                  ? 'bg-red-950/40 border-red-500 shadow-xl shadow-red-950/50 ring-2 ring-red-500/50'
                  : isCompleted
                  ? 'bg-emerald-950/20 hover:bg-emerald-950/30 border-emerald-500/30 hover:border-emerald-500/50'
                  : isInProgress
                  ? 'bg-[#141010] hover:bg-[#181212] border-red-500/30 hover:border-red-500/50'
                  : 'bg-[#101010] hover:bg-[#151515] border-white/5 hover:border-white/15'
              }`}
            >
              {/* Top Row: Episode Number Badge + Status Indicator */}
              <div className="flex items-center justify-between w-full gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center justify-center px-2.5 py-1 rounded-xl text-xs font-black font-mono shadow-sm ${
                      isActive
                        ? 'bg-red-600 text-white'
                        : isCompleted
                        ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/30'
                        : isInProgress
                        ? 'bg-red-600/20 text-red-300 border border-red-500/30'
                        : 'bg-white/5 text-gray-300 border border-white/10 group-hover:bg-red-600/20 group-hover:text-red-300'
                    }`}
                  >
                    {settings.language === 'ar' ? `الحلقة ${episode.episodeNumber}` : `EP ${episode.episodeNumber}`}
                  </span>

                  {episode.duration && (
                    <span className="text-[10px] text-gray-400 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3 text-gray-400" />
                      {episode.duration}
                    </span>
                  )}
                </div>

                {/* Status Badges */}
                {isActive ? (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-red-600 text-white text-[10px] font-bold shadow-md shadow-red-600/30 animate-pulse">
                    <Play className="w-3 h-3 fill-white" />
                    <span>{t.playing}</span>
                  </span>
                ) : isCompleted ? (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-black">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{t.completedEpisode}</span>
                  </span>
                ) : isInProgress ? (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-red-500/20 text-red-300 border border-red-500/30 text-[10px] font-black">
                    <Play className="w-3 h-3 fill-red-400" />
                    <span>{t.inProgressEpisode} ({Math.round(prog.percentage)}%)</span>
                  </span>
                ) : null}
              </div>

              {/* Episode Title */}
              <div className="w-full">
                <h4
                  className={`text-xs sm:text-sm font-bold truncate transition-colors font-heading ${
                    isActive
                      ? 'text-white'
                      : isCompleted
                      ? 'text-gray-200 group-hover:text-white'
                      : 'text-gray-300 group-hover:text-white'
                  }`}
                >
                  {episode.title || `${t.episode} ${episode.episodeNumber}`}
                </h4>
              </div>

              {/* Bottom Progress Bar */}
              {(isCompleted || isInProgress) && (
                <div className="w-full h-1 rounded-full bg-black/60 overflow-hidden -mb-1">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isCompleted
                        ? 'bg-emerald-500 w-full'
                        : 'bg-gradient-to-r from-red-600 to-rose-500'
                    }`}
                    style={{
                      width: isCompleted ? '100%' : `${Math.min(100, Math.max(5, prog?.percentage || 0))}%`,
                    }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

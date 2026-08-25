import React, { useState, useEffect } from 'react';
import {
  X,
  Trophy,
  Server,
  Play,
  Clock,
} from 'lucide-react';
import { MatchItem, StreamSource } from '../types';
import { apiService } from '../services/apiService';
import { VideoPlayer } from './VideoPlayer';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface MatchDetailsModalProps {
  match: MatchItem | null;
  onClose: () => void;
}

export const MatchDetailsModal: React.FC<MatchDetailsModalProps> = ({
  match,
  onClose,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  const [streams, setStreams] = useState<StreamSource[]>([]);
  const [activeStreamIndex, setActiveStreamIndex] = useState(0);
  const [loadingStreams, setLoadingStreams] = useState(true);
  const [isPlayingLive, setIsPlayingLive] = useState(false);

  useEffect(() => {
    if (!match) return;

    let isMounted = true;
    setLoadingStreams(true);
    setIsPlayingLive(false);

    apiService
      .getEventStreams(match.id)
      .then((resStreams) => {
        if (isMounted) {
          setStreams(resStreams);
          setActiveStreamIndex(0);
          setLoadingStreams(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load match streams', err);
        if (isMounted) {
          setLoadingStreams(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [match?.id]);

  if (!match) return null;

  const isLive = match.status === 'live';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl overflow-y-auto animate-in fade-in">
      <div className="bg-[#050505] border border-red-950/50 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden my-auto flex flex-col">
        {/* Header Bar */}
        <div className="p-4 sm:p-6 bg-[#0a0a0a] border-b border-red-950/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white font-heading">
                {match.champions}
              </h2>
              <p className="text-xs text-gray-400">{match.matchDateFormatted} • {match.matchTimeFormatted}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            data-tv-back="true"
            aria-label="Close"
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-8 space-y-6">
          {/* Active Live Video Player or Match Scoreboard */}
          {isPlayingLive && streams.length > 0 ? (
            <div className="space-y-4">
              <VideoPlayer
                title={`${match.team1.name} VS ${match.team2.name}`}
                subtitle={`${match.champions} • ${match.channel || 'Live Stream'}`}
                sources={streams}
                activeSourceIndex={activeStreamIndex}
                onSelectSource={(idx) => setActiveStreamIndex(idx)}
                isLive={true}
              />
              <div className="flex justify-end">
                <button
                  onClick={() => setIsPlayingLive(false)}
                  className="text-xs text-gray-400 hover:text-white underline cursor-pointer"
                >
                  {settings.language === 'ar' ? 'إغلاق المشغل والعودة لتفاصيل المباراة' : 'Close player and return to match details'}
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-[#0a0a0a] border border-red-950/40 p-5 sm:p-10 shadow-xl space-y-6 sm:space-y-8">
              {/* Live Status Indicator */}
              <div className="flex justify-center">
                {isLive ? (
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/20 text-red-400 border border-red-500/40 text-xs sm:text-sm font-black animate-pulse">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                    </span>
                    <span>{t.liveNow}</span>
                  </div>
                ) : match.status === 'finished' ? (
                  <span className="px-4 py-1.5 rounded-full bg-black/60 text-gray-300 text-xs font-bold border border-white/10">
                    {t.finished}
                  </span>
                ) : (
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-red-300 bg-red-950/40 px-4 py-1.5 rounded-full border border-red-500/30 font-bold">
                    <Clock className="w-4 h-4 text-red-400" />
                    <span>{match.matchTimeFormatted || (settings.language === 'ar' ? 'قريباً' : 'Upcoming')}</span>
                  </div>
                )}
              </div>

              {/* Match Head-to-Head */}
              <div className="flex items-center justify-between gap-3 sm:gap-4 max-w-2xl mx-auto">
                {/* Team 1 */}
                <div className="flex-1 flex flex-col items-center text-center space-y-2 sm:space-y-3">
                  <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl bg-[#141414] border border-white/10 p-2 sm:p-3 flex items-center justify-center shadow-lg">
                    <img
                      src={match.team1.logo}
                      alt={match.team1.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://ssl.gstatic.com/onebox/media/sports/logos/pk-hNCNpGM_JDoHHvLVF-Q_96x96.png';
                      }}
                    />
                  </div>
                  <h3 className="font-extrabold text-xs sm:text-base text-white font-heading">
                    {match.team1.name}
                  </h3>
                </div>

                {/* VS Badge (No score numbers) */}
                <div className="px-2 sm:px-4 text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-[#141414] border border-red-500/30 flex flex-col items-center justify-center shadow-lg">
                    {isLive ? (
                      <span className="text-red-500 font-black text-xs sm:text-sm animate-pulse">LIVE</span>
                    ) : match.status === 'finished' ? (
                      <span className="text-gray-400 font-black text-xs sm:text-sm">{t.finished}</span>
                    ) : (
                      <span className="text-white font-black text-xs sm:text-sm">VS</span>
                    )}
                  </div>
                </div>

                {/* Team 2 */}
                <div className="flex-1 flex flex-col items-center text-center space-y-2 sm:space-y-3">
                  <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl bg-[#141414] border border-white/10 p-2 sm:p-3 flex items-center justify-center shadow-lg">
                    <img
                      src={match.team2.logo}
                      alt={match.team2.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://ssl.gstatic.com/onebox/media/sports/logos/SQB-jlVosxVV1Ce79FhbOA_96x96.png';
                      }}
                    />
                  </div>
                  <h3 className="font-extrabold text-xs sm:text-base text-white font-heading">
                    {match.team2.name}
                  </h3>
                </div>
              </div>

              {/* Match Extra Info Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                <div className="p-3 rounded-2xl bg-[#141414] border border-white/5 text-center">
                  <span className="text-[11px] text-gray-400 block">{settings.language === 'ar' ? 'القناة الناقلة' : 'Channel'}</span>
                  <span className="text-xs sm:text-sm font-bold text-gray-200 mt-0.5 block">
                    {match.channel || 'beIN SPORTS'}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-[#141414] border border-white/5 text-center">
                  <span className="text-[11px] text-gray-400 block">{settings.language === 'ar' ? 'المعلق' : 'Commentator'}</span>
                  <span className="text-xs sm:text-sm font-bold text-gray-200 mt-0.5 block">
                    {match.commentary || (settings.language === 'ar' ? 'غير محدد' : 'TBD')}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-[#141414] border border-white/5 text-center col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-gray-400 block">{settings.language === 'ar' ? 'البطولة' : 'Championship'}</span>
                  <span className="text-xs sm:text-sm font-bold text-gray-200 mt-0.5 block truncate">
                    {match.champions}
                  </span>
                </div>
              </div>

              {/* Action: Play Stream */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 justify-center">
                <button
                  onClick={() => setIsPlayingLive(true)}
                  disabled={loadingStreams || streams.length === 0}
                  data-tv-focus="true"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 via-red-500 to-rose-600 hover:from-red-500 hover:to-rose-500 disabled:opacity-40 text-white font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-red-600/40 border border-red-400/30 transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>{isLive ? t.watchLive : (settings.language === 'ar' ? 'تشغيل البث التجريبي' : 'Start Stream')}</span>
                </button>
              </div>
            </div>
          )}

          {/* Servers selection list */}
          <div className="space-y-3">
            <h4 className="text-xs sm:text-sm font-bold text-gray-300 flex items-center gap-2 font-heading">
              <Server className="w-4 h-4 text-red-500" />
              <span>{t.servers} ({streams.length})</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {streams.map((server, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveStreamIndex(idx);
                    setIsPlayingLive(true);
                  }}
                  data-tv-focus="true"
                  className={`p-3.5 rounded-2xl border transition-all text-right flex items-center justify-between cursor-pointer ${
                    activeStreamIndex === idx && isPlayingLive
                      ? 'bg-red-600/20 border-red-500/50 text-white'
                      : 'bg-[#0e0e0e] hover:bg-[#141414] border-white/5 text-gray-300'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold block">{server.serverName || `Server ${idx + 1}`}</span>
                    <span className="text-[10px] text-gray-400 font-mono block">{server.quality || 'Auto 1080p'}</span>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

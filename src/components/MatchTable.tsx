import React from 'react';
import { Tv, Mic, Clock, Play, Trophy } from 'lucide-react';
import { MatchItem } from '../types';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface MatchTableProps {
  matches: MatchItem[];
  onSelectMatch: (match: MatchItem) => void;
  onWatchMatch: (match: MatchItem) => void;
}

export const MatchTable: React.FC<MatchTableProps> = ({
  matches,
  onSelectMatch,
  onWatchMatch,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  // Group matches by championship / league
  const groupedMatches: Record<string, MatchItem[]> = {};
  matches.forEach((match) => {
    const league = match.champions || (settings.language === 'ar' ? 'مباريات اليوم' : 'Today’s Matches');
    if (!groupedMatches[league]) {
      groupedMatches[league] = [];
    }
    groupedMatches[league].push(match);
  });

  return (
    <div className="space-y-6">
      {Object.entries(groupedMatches).map(([leagueName, leagueMatches]) => (
        <div
          key={leagueName}
          className="rounded-2xl sm:rounded-3xl bg-[#0a0a0a] border border-red-950/40 overflow-hidden shadow-xl"
        >
          {/* League Header */}
          <div className="bg-gradient-to-r from-red-950/40 via-red-900/10 to-transparent px-4 sm:px-6 py-3 sm:py-4 border-b border-red-950/40 border-r-4 border-r-red-600 flex items-center justify-between">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400">
                <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <h2 className="text-sm sm:text-base font-bold text-white font-heading">
                {leagueName}
              </h2>
            </div>
            <span className="text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10">
              {leagueMatches.length} {settings.language === 'ar' ? (leagueMatches.length > 1 ? 'مباريات' : 'مباراة') : 'Matches'}
            </span>
          </div>

          {/* Matches Rows */}
          <div className="divide-y divide-white/5">
            {leagueMatches.map((match) => {
              const isLive = match.status === 'live';
              const isFinished = match.status === 'finished';

              return (
                <div
                  key={match.id}
                  id={`match-row-${match.id}`}
                  data-tv-focus="true"
                  tabIndex={0}
                  className="p-3 sm:p-5 hover:bg-[#111111] transition-colors flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-5 focus:outline-none"
                >
                  {/* Status & Timing Indicator */}
                  <div className="flex md:flex-col items-center justify-between w-full md:w-32 text-center shrink-0">
                    {isLive ? (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600/20 text-red-400 border border-red-500/40 font-black text-[11px] sm:text-xs">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                        <span>{t.liveNow}</span>
                      </div>
                    ) : isFinished ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-black/60 text-gray-400 text-[11px] sm:text-xs font-bold border border-white/10">
                        {t.finished}
                      </span>
                    ) : (
                      <div className="flex items-center gap-1 text-[11px] sm:text-xs text-red-300 bg-red-950/40 px-2.5 py-0.5 rounded-full border border-red-500/30 font-bold">
                        <Clock className="w-3 h-3 text-red-400" />
                        <span>{match.matchTimeFormatted || (settings.language === 'ar' ? 'قريباً' : 'Upcoming')}</span>
                      </div>
                    )}
                    <span className="text-[10px] text-gray-400 mt-1 hidden md:block">
                      {match.matchDateFormatted}
                    </span>
                  </div>

                  {/* Teams Display (Clean Card without scores) */}
                  <div className="flex-1 w-full flex items-center justify-between max-w-xl px-1 sm:px-4 py-1">
                    {/* Team 1 */}
                    <div className="flex items-center gap-2 sm:gap-3 flex-1 justify-end text-left">
                      <span className="font-bold text-xs sm:text-sm text-gray-100 font-heading line-clamp-1 text-right">
                        {match.team1.name}
                      </span>
                      <img
                        src={match.team1.logo}
                        alt={match.team1.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 sm:w-10 sm:h-10 object-contain shrink-0 p-1 bg-white/5 rounded-xl border border-white/10"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://ssl.gstatic.com/onebox/media/sports/logos/pk-hNCNpGM_JDoHHvLVF-Q_96x96.png';
                        }}
                      />
                    </div>

                    {/* Fixed VS Badge (No score numbers) */}
                    <div className="px-3 sm:px-6 text-center shrink-0">
                      <div className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-black text-gray-300">
                        {isLive ? (
                          <span className="text-red-400 font-black">LIVE</span>
                        ) : isFinished ? (
                          <span className="text-gray-400">{t.finished}</span>
                        ) : (
                          <span className="text-gray-300">VS</span>
                        )}
                      </div>
                    </div>

                    {/* Team 2 */}
                    <div className="flex items-center gap-2 sm:gap-3 flex-1 justify-start text-right">
                      <img
                        src={match.team2.logo}
                        alt={match.team2.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 sm:w-10 sm:h-10 object-contain shrink-0 p-1 bg-white/5 rounded-xl border border-white/10"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://ssl.gstatic.com/onebox/media/sports/logos/SQB-jlVosxVV1Ce79FhbOA_96x96.png';
                        }}
                      />
                      <span className="font-bold text-xs sm:text-sm text-gray-100 font-heading line-clamp-1 text-left">
                        {match.team2.name}
                      </span>
                    </div>
                  </div>

                  {/* Channel, Commentary & Actions */}
                  <div className="w-full md:w-auto flex flex-row md:flex-col items-center md:items-end justify-between gap-2.5 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-white/5">
                    <div className="flex items-center gap-2.5 text-[11px] text-gray-400">
                      {match.channel && (
                        <span className="flex items-center gap-1">
                          <Tv className="w-3 h-3 text-red-500" />
                          <span className="truncate max-w-[110px] sm:max-w-[150px]">{match.channel}</span>
                        </span>
                      )}
                      {match.commentary && (
                        <span className="hidden sm:flex items-center gap-1">
                          <Mic className="w-3 h-3 text-red-400" />
                          <span>{match.commentary}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onWatchMatch(match)}
                        data-tv-focus="true"
                        className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-bold text-[11px] sm:text-xs bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-md shadow-red-600/30 border border-red-400/30 transition-all active:scale-95 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>{isLive ? t.watchLive : t.servers}</span>
                      </button>

                      <button
                        onClick={() => onSelectMatch(match)}
                        data-tv-focus="true"
                        className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 border border-white/5 text-[11px] sm:text-xs font-semibold cursor-pointer active:scale-95"
                      >
                        {settings.language === 'ar' ? 'تفاصيل' : 'Details'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

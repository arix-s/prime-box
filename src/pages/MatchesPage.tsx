import React, { useEffect, useState } from 'react';
import { Radio, RefreshCw, Trophy, Clock, CheckCircle2 } from 'lucide-react';
import { MatchItem } from '../types';
import { apiService } from '../services/apiService';
import { MatchTable } from '../components/MatchTable';
import { MatchRowSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface MatchesPageProps {
  onSelectMatch: (match: MatchItem) => void;
  onWatchMatch: (match: MatchItem) => void;
}

export const MatchesPage: React.FC<MatchesPageProps> = ({
  onSelectMatch,
  onWatchMatch,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  const [matches, setMatches] = useState<MatchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | 'live' | 'upcoming' | 'finished'>('all');

  const fetchMatches = async (isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const data = await apiService.getEvents();
      setMatches(data || []);
    } catch (err: any) {
      console.error('Failed to load events', err);
      setError(err.message || 'تعذر تحميل قائمة المباريات حالياً');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMatches();
    // Auto-refresh match statuses every 45 seconds
    const interval = setInterval(() => {
      fetchMatches(true);
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  const liveCount = matches.filter(m => m.status === 'live').length;
  const upcomingCount = matches.filter(m => m.status === 'not_started').length;
  const finishedCount = matches.filter(m => m.status === 'finished').length;

  const filteredMatches = matches.filter((m) => {
    if (statusFilter === 'live') return m.status === 'live';
    if (statusFilter === 'upcoming') return m.status === 'not_started';
    if (statusFilter === 'finished') return m.status === 'finished';
    return true;
  });

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4 sm:pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-red-700 via-red-600 to-rose-500 flex items-center justify-center text-white shadow-lg shadow-red-600/30 shrink-0">
            <Radio className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white font-heading">
                {t.matches}
              </h1>
              {liveCount > 0 && (
                <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  {liveCount} {t.liveNow}
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-gray-400">
              {settings.language === 'ar'
                ? 'جدول مباريات اليوم، نتائج مباشرة، وبث عالي الدقة دون تقطيع'
                : 'Today’s live football matches, high-speed multi-quality streams'}
            </p>
          </div>
        </div>

        {/* Manual Refresh Button */}
        <button
          onClick={() => fetchMatches(true)}
          disabled={refreshing}
          data-tv-focus="true"
          className="flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-xl bg-[#121212] hover:bg-white/10 text-gray-200 text-xs font-bold border border-white/5 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-red-400' : ''}`} />
          <span>{settings.language === 'ar' ? 'تحديث النتائج' : 'Refresh'}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2">
        <button
          onClick={() => setStatusFilter('all')}
          data-tv-focus="true"
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border shrink-0 cursor-pointer ${
            statusFilter === 'all'
              ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-600/30'
              : 'bg-[#101010] text-gray-300 border-white/5 hover:bg-white/5'
          }`}
        >
          <span>{settings.language === 'ar' ? 'جميع المباريات' : 'All Matches'} ({matches.length})</span>
        </button>

        <button
          onClick={() => setStatusFilter('live')}
          data-tv-focus="true"
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border shrink-0 cursor-pointer ${
            statusFilter === 'live'
              ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-600/30'
              : 'bg-[#101010] text-gray-300 border-white/5 hover:bg-white/5'
          }`}
        >
          <Radio className="w-3.5 h-3.5 text-red-400" />
          <span>{t.liveNow} ({liveCount})</span>
        </button>

        <button
          onClick={() => setStatusFilter('upcoming')}
          data-tv-focus="true"
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border shrink-0 cursor-pointer ${
            statusFilter === 'upcoming'
              ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-600/30'
              : 'bg-[#101010] text-gray-300 border-white/5 hover:bg-white/5'
          }`}
        >
          <Clock className="w-3.5 h-3.5 text-yellow-400" />
          <span>{t.upcoming} ({upcomingCount})</span>
        </button>

        <button
          onClick={() => setStatusFilter('finished')}
          data-tv-focus="true"
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border shrink-0 cursor-pointer ${
            statusFilter === 'finished'
              ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-600/30'
              : 'bg-[#101010] text-gray-300 border-white/5 hover:bg-white/5'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>{t.finished} ({finishedCount})</span>
        </button>
      </div>

      {/* Matches List Content */}
      {loading && !refreshing ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <MatchRowSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => fetchMatches()} />
      ) : filteredMatches.length === 0 ? (
        <EmptyState
          title={settings.language === 'ar' ? 'لا توجد مباريات مطابقة' : 'No matches found'}
          message={settings.language === 'ar' ? 'لا توجد مباريات مجدولة تحت هذا الفلتر حالياً.' : 'No matches available for this filter.'}
          actionLabel={settings.language === 'ar' ? 'عرض الكل' : 'View All'}
          onAction={() => setStatusFilter('all')}
        />
      ) : (
        <div className="space-y-4">
          <MatchTable
            matches={filteredMatches}
            onSelectMatch={onSelectMatch}
            onWatchMatch={onWatchMatch}
          />
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Play, Star, Tv, Bookmark, Check } from 'lucide-react';
import { MediaItem } from '../types';

interface SeriesCardProps {
  series?: MediaItem;
  item?: MediaItem;
  onSelect: (series: MediaItem) => void;
  onToggleFavorite?: (series: MediaItem) => void;
  isFav?: boolean;
}

export const SeriesCard: React.FC<SeriesCardProps> = ({
  series,
  item,
  onSelect,
  onToggleFavorite,
  isFav = false,
}) => {
  const currentSeries = series || item;

  if (!currentSeries || !currentSeries.id) {
    return null;
  }

  const seasonsCount = currentSeries.seasons?.length || 1;
  const ratingDisplay = typeof currentSeries.rating === 'number'
    ? currentSeries.rating.toFixed(1)
    : (currentSeries.rating || '8.5');

  return (
    <div
      onClick={() => onSelect(currentSeries)}
      data-tv-focus="true"
      id={`series-card-${currentSeries.id}`}
      tabIndex={0}
      className="group relative cursor-pointer rounded-2xl overflow-hidden bg-[#0e0e0e] border border-white/5 hover:border-red-600/60 transition-all duration-300 hover:shadow-2xl hover:shadow-red-950/50 flex flex-col focus:outline-none"
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#141414]">
        <img
          src={currentSeries.poster || 'https://images.unsplash.com/photo-1514533450685-4493e01d1fdc?w=800'}
          alt={currentSeries.title || 'Series'}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1514533450685-4493e01d1fdc?w=800';
          }}
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between pointer-events-none">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-black/75 backdrop-blur-md text-red-300 border border-red-500/30 flex items-center gap-1">
            <Tv className="w-3 h-3 text-red-400" />
            <span>مسلسل</span>
          </span>

          <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md text-red-400 text-xs font-black border border-red-500/30">
            <Star className="w-3 h-3 fill-red-400 text-red-400" />
            <span>{ratingDisplay}</span>
          </div>
        </div>

        {/* Bottom Season Badge */}
        <div className="absolute bottom-2.5 right-2.5 pointer-events-none">
          <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-md text-gray-200 text-[11px] font-bold border border-white/10">
            {seasonsCount} {seasonsCount > 1 ? 'مواسم' : 'موسم'}
          </span>
        </div>

        {/* Hover Quick Action Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
          <div className="flex flex-col items-center gap-2.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect(currentSeries);
              }}
              className="w-12 h-12 rounded-full bg-gradient-to-tr from-red-700 via-red-600 to-rose-500 hover:from-red-600 hover:to-rose-400 text-white flex items-center justify-center shadow-xl shadow-red-600/50 transform scale-90 group-hover:scale-100 transition-transform cursor-pointer"
              title="عرض الحلقات"
            >
              <Play className="w-6 h-6 fill-white ml-0.5" />
            </button>

            {onToggleFavorite && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(currentSeries);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-bold backdrop-blur-md border transition-all flex items-center gap-1 cursor-pointer ${
                  isFav
                    ? 'bg-red-600/30 text-red-300 border-red-500/50 shadow-md shadow-red-600/20'
                    : 'bg-black/70 text-white border-white/20 hover:bg-white/20'
                }`}
              >
                {isFav ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                <span>{isFav ? 'في قائمتي' : 'حفظ'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-sm sm:text-base text-gray-100 line-clamp-1 group-hover:text-red-400 transition-colors font-heading">
            {currentSeries.title}
          </h3>
          <div className="flex items-center gap-2 mt-1.5 text-xs text-gray-400 font-medium">
            <span>{currentSeries.year || '2024'}</span>
            <span>•</span>
            <span className="line-clamp-1">{currentSeries.genres?.[0] || 'دراما'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

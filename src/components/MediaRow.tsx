import React, { useRef } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { MediaItem } from '../types';
import { MovieCard } from './MovieCard';
import { SeriesCard } from './SeriesCard';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface MediaRowProps {
  title: string;
  subtitle?: string;
  icon?: React.ElementType;
  items: MediaItem[];
  badge?: string;
  badgeColor?: string;
  onSelectMedia: (item: MediaItem) => void;
  onQuickWatch?: (item: MediaItem) => void;
  onToggleFavorite: (item: MediaItem) => void;
  isFavorite: (id: string) => boolean;
  onViewMore?: () => void;
  isLoading?: boolean;
}

export const MediaRow: React.FC<MediaRowProps> = ({
  title,
  subtitle,
  icon: Icon,
  items,
  badge,
  badgeColor = 'bg-red-600/20 text-red-300 border-red-500/30',
  onSelectMedia,
  onQuickWatch,
  onToggleFavorite,
  isFavorite,
  onViewMore,
  isLoading = false,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!rowRef.current) return;
    const scrollAmount = rowRef.current.clientWidth * 0.75;
    rowRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  if (!isLoading && items.length === 0) {
    return null;
  }

  return (
    <section className="relative space-y-2.5 sm:space-y-3 group/row">
      {/* Row Header */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2 sm:gap-3">
          {Icon && (
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-red-950/40 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0">
              <Icon className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-2xl font-black text-white font-heading tracking-tight">
                {title}
              </h2>
              {badge && (
                <span
                  className={`text-[10px] sm:text-xs font-black px-2 py-0.2 sm:px-2.5 sm:py-0.5 rounded-full border ${badgeColor}`}
                >
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-[11px] sm:text-xs text-gray-400 hidden sm:block">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Scroll Navigation Arrows for Desktop */}
          <div className="hidden sm:flex items-center gap-1 opacity-80 group-hover/row:opacity-100 transition-opacity">
            <button
              onClick={() => scroll(isRtl ? 'right' : 'left')}
              aria-label="Scroll Prev"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/5 hover:bg-white/15 active:bg-white/20 text-gray-300 hover:text-white border border-white/5 flex items-center justify-center transition-all cursor-pointer"
              data-tv-focus="true"
            >
              {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              onClick={() => scroll(isRtl ? 'left' : 'right')}
              aria-label="Scroll Next"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/5 hover:bg-white/15 active:bg-white/20 text-gray-300 hover:text-white border border-white/5 flex items-center justify-center transition-all cursor-pointer"
              data-tv-focus="true"
            >
              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          {onViewMore && (
            <button
              onClick={onViewMore}
              data-tv-focus="true"
              className="flex items-center gap-1 text-xs font-bold text-red-400 hover:text-red-300 bg-red-600/10 hover:bg-red-600/20 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl border border-red-500/20 transition-all cursor-pointer"
            >
              <span>{t.viewMore}</span>
              {isRtl ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Swipeable / Scrollable Carousel Container */}
      <div className="relative">
        <div
          ref={rowRef}
          className="flex items-stretch gap-2.5 sm:gap-4 overflow-x-auto scrollbar-none py-1.5 px-1 scroll-smooth snap-x snap-mandatory"
        >
          {isLoading ? (
            Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="w-[125px] sm:w-[170px] md:w-[190px] lg:w-[210px] shrink-0 space-y-2 snap-start animate-pulse"
              >
                <div className="aspect-[2/3] bg-white/5 rounded-2xl border border-white/5" />
                <div className="h-4 bg-white/10 rounded w-3/4" />
                <div className="h-3 bg-white/5 rounded w-1/2" />
              </div>
            ))
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="w-[125px] sm:w-[170px] md:w-[190px] lg:w-[210px] shrink-0 snap-start"
              >
                {item.type === 'series' ? (
                  <SeriesCard
                    item={item}
                    onSelect={onSelectMedia}
                    onToggleFavorite={onToggleFavorite}
                    isFav={isFavorite(item.id)}
                  />
                ) : (
                  <MovieCard
                    item={item}
                    onSelect={onSelectMedia}
                    onQuickWatch={onQuickWatch}
                    onToggleFavorite={onToggleFavorite}
                    isFav={isFavorite(item.id)}
                  />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

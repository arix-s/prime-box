import React, { useState, useEffect, useRef } from 'react';
import { Play, Info, Star, Plus, Check, Flame, ChevronRight, ChevronLeft } from 'lucide-react';
import { MediaItem } from '../types';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface HeroProps {
  item?: MediaItem;
  items?: MediaItem[];
  onWatch: (item: MediaItem) => void;
  onDetails: (item: MediaItem) => void;
  onToggleFavorite: (item: MediaItem) => void;
  isFav: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  item,
  items = [],
  onWatch,
  onDetails,
  onToggleFavorite,
  isFav,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  const slideList = items.length > 0 ? items.slice(0, 6) : (item ? [item] : []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeItem = slideList[currentIndex] || item;

  // Auto slide every 6 seconds
  useEffect(() => {
    if (slideList.length <= 1) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideList.length);
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slideList.length]);

  if (!activeItem) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slideList.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slideList.length) % slideList.length);
  };

  return (
    <div className="relative w-full min-h-[230px] sm:min-h-[290px] md:min-h-[360px] lg:min-h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden mb-6 sm:mb-8 border border-red-950/40 shadow-xl bg-[#080808] flex items-end select-none group">
      {/* Backdrop Image */}
      <img
        key={activeItem.id}
        src={activeItem.backdrop || activeItem.poster}
        alt={activeItem.title}
        loading="eager"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
        onError={(e) => {
          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800';
        }}
      />

      {/* Atmospheric Cinema Red Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent w-full md:w-3/4" />

      {/* Slider Nav Arrows (Desktop / Tablet) */}
      {slideList.length > 1 && (
        <div className="absolute inset-y-0 inset-x-2 sm:inset-x-4 flex items-center justify-between pointer-events-none z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous"
            className="p-1.5 sm:p-2.5 rounded-full bg-black/40 hover:bg-black/80 text-white/70 hover:text-white border border-white/10 backdrop-blur-md transition-all pointer-events-auto opacity-0 group-hover:opacity-100 active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next"
            className="p-1.5 sm:p-2.5 rounded-full bg-black/40 hover:bg-black/80 text-white/70 hover:text-white border border-white/10 backdrop-blur-md transition-all pointer-events-auto opacity-0 group-hover:opacity-100 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      )}

      {/* Content Info */}
      <div className="relative z-10 p-3.5 sm:p-6 md:p-8 max-w-2xl space-y-2 sm:space-y-3">
        {/* Badges Bar */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-bold">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white text-[9px] sm:text-[10px] font-black uppercase tracking-wider shadow-md shadow-red-600/30 border border-red-400/30">
            <Flame className="w-3 h-3" />
            <span>PRIME</span>
          </span>

          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-red-950/40 text-red-300 border border-red-500/30 backdrop-blur-md">
            <Star className="w-3 h-3 fill-red-400 text-red-400" />
            <span>{typeof activeItem.rating === 'number' ? activeItem.rating.toFixed(1) : activeItem.rating}</span>
          </span>

          {activeItem.year && (
            <span className="px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-md text-gray-200 border border-white/10 text-[10px] sm:text-[11px]">
              {activeItem.year}
            </span>
          )}

          {activeItem.quality && (
            <span className="px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-md text-emerald-300 border border-emerald-500/30 font-mono text-[10px] sm:text-[11px]">
              {activeItem.quality}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-black text-white leading-tight font-heading drop-shadow-md line-clamp-1">
          {activeItem.title}
        </h1>

        {/* Overview - Short snippet */}
        <p className="text-xs sm:text-sm text-gray-300 line-clamp-2 leading-relaxed font-normal max-w-xl">
          {activeItem.overview}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1 sm:pt-2">
          <button
            id="hero-watch-now-btn"
            onClick={() => onWatch(activeItem)}
            data-tv-focus="true"
            className="flex items-center gap-1.5 px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black text-xs sm:text-sm shadow-lg shadow-red-600/30 border border-red-400/30 transition-all active:scale-95 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white text-white" />
            <span>{t.watchNow}</span>
          </button>

          <button
            id="hero-details-btn"
            onClick={() => onDetails(activeItem)}
            data-tv-focus="true"
            className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md font-bold text-xs sm:text-sm border border-white/15 transition-all active:scale-95 cursor-pointer"
          >
            <Info className="w-4 h-4 text-gray-200" />
            <span>{t.details}</span>
          </button>

          <button
            id="hero-fav-btn"
            onClick={() => onToggleFavorite(activeItem)}
            data-tv-focus="true"
            aria-label={t.addToFavorites}
            className={`p-2 sm:p-2.5 rounded-xl border backdrop-blur-md transition-all cursor-pointer active:scale-95 ${
              isFav
                ? 'bg-red-600/20 text-red-300 border-red-500/40 shadow-md shadow-red-600/20'
                : 'bg-white/10 text-gray-200 border-white/20 hover:bg-white/20'
            }`}
          >
            {isFav ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Slide Navigation Indicator Dots */}
      {slideList.length > 1 && (
        <div className="absolute bottom-3 left-4 z-20 flex items-center gap-1.5 bg-black/40 px-2 py-1 rounded-full border border-white/10 backdrop-blur-md">
          {slideList.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => setCurrentIndex(dotIdx)}
              aria-label={`Slide ${dotIdx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                dotIdx === currentIndex ? 'w-5 bg-red-500' : 'w-1.5 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

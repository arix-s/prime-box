import React from 'react';

export const MediaCardSkeleton: React.FC = () => {
  return (
    <div className="rounded-2xl overflow-hidden bg-[#0e0e0e] border border-white/5 p-0 flex flex-col animate-shimmer">
      <div className="aspect-[2/3] w-full bg-[#141414]" />
      <div className="p-3.5 space-y-2">
        <div className="h-4 bg-[#1f1f1f] rounded-md w-3/4" />
        <div className="h-3 bg-[#1f1f1f] rounded-md w-1/2" />
      </div>
    </div>
  );
};

export const HeroSkeleton: React.FC = () => {
  return (
    <div className="w-full min-h-[460px] md:min-h-[540px] rounded-3xl bg-[#0a0a0a] border border-white/5 animate-shimmer p-8 sm:p-14 flex flex-col justify-end space-y-4">
      <div className="h-6 bg-[#1f1f1f] rounded-full w-32" />
      <div className="h-10 bg-[#1f1f1f] rounded-xl w-3/4 max-w-lg" />
      <div className="h-4 bg-[#1f1f1f] rounded-md w-full max-w-xl" />
      <div className="h-4 bg-[#1f1f1f] rounded-md w-2/3 max-w-md" />
      <div className="flex gap-3 pt-4">
        <div className="h-12 bg-red-950/40 rounded-2xl w-36" />
        <div className="h-12 bg-[#1f1f1f] rounded-2xl w-36" />
      </div>
    </div>
  );
};

export const MatchRowSkeleton: React.FC = () => {
  return (
    <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 animate-shimmer flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="h-6 bg-[#1f1f1f] rounded-full w-28" />
      <div className="flex items-center gap-8 w-full max-w-md justify-center">
        <div className="h-5 bg-[#1f1f1f] rounded w-28" />
        <div className="h-10 w-10 bg-[#1f1f1f] rounded-xl" />
        <div className="h-8 bg-[#1f1f1f] rounded-xl w-16" />
        <div className="h-10 w-10 bg-[#1f1f1f] rounded-xl" />
        <div className="h-5 bg-[#1f1f1f] rounded w-28" />
      </div>
      <div className="h-10 bg-[#1f1f1f] rounded-xl w-36" />
    </div>
  );
};

export const GridSkeleton: React.FC<{ count?: number }> = ({ count = 12 }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <MediaCardSkeleton key={i} />
      ))}
    </div>
  );
};

import React from 'react';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  message?: string;
  actionText?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'لا توجد نتائج',
  description,
  message,
  actionText,
  actionLabel,
  onAction,
}) => {
  const displayDesc = message || description || 'لم نتمكن من العثور على أي محتوى يطابق خيارات البحث الحالية.';
  const displayBtnText = actionLabel || actionText;

  return (
    <div className="w-full p-12 sm:p-16 rounded-3xl bg-[#0a0a0a] border border-white/5 text-center flex flex-col items-center justify-center space-y-4 my-8">
      <div className="w-16 h-16 rounded-2xl bg-[#141414] border border-white/10 flex items-center justify-center text-gray-400">
        <SearchX className="w-8 h-8" />
      </div>
      <div className="max-w-md space-y-1.5">
        <h3 className="text-lg sm:text-xl font-bold text-white font-heading">{title}</h3>
        <p className="text-xs sm:text-sm text-gray-400">{displayDesc}</p>
      </div>
      {displayBtnText && onAction && (
        <button
          onClick={onAction}
          data-tv-focus="true"
          className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs sm:text-sm border border-white/10 transition-all cursor-pointer"
        >
          {displayBtnText}
        </button>
      )}
    </div>
  );
};

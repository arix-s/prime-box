import React from 'react';
import { AlertCircle, RefreshCw, Film, Tv, Radio } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  type?: 'movies' | 'series' | 'matches' | 'player' | 'general';
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message,
  onRetry,
  type = 'general',
}) => {
  const getDefaultMessage = () => {
    switch (type) {
      case 'movies':
        return 'تعذر تحميل الأفلام حالياً، يرجى المحاولة مرة أخرى.';
      case 'series':
        return 'تعذر تحميل المسلسلات حالياً، يرجى المحاولة مرة أخرى.';
      case 'matches':
        return 'تعذر تحميل قائمة المباريات المباشرة حالياً.';
      case 'player':
        return 'تعذر تشغيل هذا السيرفر، جرّب سيرفراً آخر.';
      default:
        return 'حدث خطأ غير متوقع أثناء جلب البيانات.';
    }
  };

  return (
    <div className="w-full p-10 sm:p-14 rounded-3xl bg-[#0a0a0a] border border-red-500/20 text-center flex flex-col items-center justify-center space-y-4 my-6">
      <div className="w-16 h-16 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400">
        <AlertCircle className="w-8 h-8" />
      </div>
      <div className="max-w-md space-y-1.5">
        <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
          تنبيه في الاتصال
        </h3>
        <p className="text-xs sm:text-sm text-gray-300 font-normal">
          {message || getDefaultMessage()}
        </p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          data-tv-focus="true"
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-600/30 transition-all hover:scale-105 active:scale-95"
        >
          <RefreshCw className="w-4 h-4" />
          <span>إعادة المحاولة</span>
        </button>
      )}
    </div>
  );
};

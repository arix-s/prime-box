import React, { useState } from 'react';
import { Send, X, Download } from 'lucide-react';
import { PrimeBoxLogo } from './PrimeBoxLogo';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface AppDownloadBannerProps {
  telegramUrl?: string;
  onOpenModal?: () => void;
}

export const AppDownloadBanner: React.FC<AppDownloadBannerProps> = ({
  telegramUrl = 'https://t.me/airx4',
  onOpenModal,
}) => {
  const [isVisible, setIsVisible] = useState(() => {
    // Check if dismissed in current session
    return sessionStorage.getItem('primebox_banner_dismissed') !== 'true';
  });

  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';

  if (!isVisible) return null;

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem('primebox_banner_dismissed', 'true');
  };

  const handleAction = () => {
    if (onOpenModal) {
      onOpenModal();
    } else {
      window.open(telegramUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <aside
      aria-label="App Download Notice"
      className={`fixed z-30 transition-all duration-300 pointer-events-auto ${
        /* Mobile: right above bottom navigation bar */
        'bottom-[68px] inset-x-2.5 sm:inset-x-6'
      } ${
        /* Desktop: docked above footer on the content side */
        isRtl ? 'md:bottom-4 md:right-24 md:left-auto md:max-w-md' : 'md:bottom-4 md:left-24 md:right-auto md:max-w-md'
      }`}
    >
      <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-[#111111]/95 backdrop-blur-xl border border-red-500/40 px-3 py-2 shadow-2xl shadow-black/80 flex items-center justify-between gap-2.5">
        {/* Subtle Ambient Red Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 via-rose-600/5 to-transparent pointer-events-none" />

        {/* Left / Start: Logo & Short Text */}
        <div
          onClick={handleAction}
          className="flex items-center gap-2.5 min-w-0 cursor-pointer group flex-1"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-red-600 to-rose-600 p-0.5 shadow-md shadow-red-600/30 shrink-0 flex items-center justify-center">
            <div className="w-full h-full rounded-[6px] bg-[#0c0c0c] flex items-center justify-center p-0.5">
              <PrimeBoxLogo size="xs" showText={false} />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h4 className="text-[11px] sm:text-xs font-black text-white font-heading truncate">
                {t.appName} TV & APK
              </h4>
              <span className="px-1.5 py-0.2 rounded bg-red-600/20 text-red-400 text-[9px] font-bold border border-red-500/30">
                PRO
              </span>
            </div>
            <p className="text-[10px] text-gray-400 truncate">
              {t.downloadAppCompact}
            </p>
          </div>
        </div>

        {/* Action Button & Dismiss Button */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={handleAction}
            data-tv-focus="true"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-[10px] sm:text-xs font-black shadow-md shadow-red-600/30 border border-red-400/30 transition-all active:scale-95 cursor-pointer"
          >
            <Send className="w-3 h-3" />
            <span>{t.joinTelegram.split(' ')[0] || 'تحميل'}</span>
          </button>

          <button
            onClick={handleDismiss}
            aria-label={t.hideBanner}
            title={t.hideBanner}
            className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};

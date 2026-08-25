import React from 'react';
import { Send, X, Sparkles, CheckCircle2, ExternalLink, Bell } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface TelegramModalProps {
  isOpen: boolean;
  onClose: () => void;
  telegramUrl?: string;
}

export const TelegramModal: React.FC<TelegramModalProps> = ({
  isOpen,
  onClose,
  telegramUrl = 'https://t.me/airx4',
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  if (!isOpen) return null;

  const handleJoinTelegram = () => {
    window.open(telegramUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Dialog Card */}
      <div
        className="relative w-full max-w-md bg-gradient-to-b from-[#141414] via-[#0f0f0f] to-[#0a0a0a] border-2 border-red-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_60px_rgba(220,38,38,0.3)] text-white space-y-6 z-10 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Top Glow Accent */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 bg-red-600/30 blur-2xl rounded-full pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 left-4 w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 active:bg-white/20 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon + Brand */}
        <div className="flex flex-col items-center text-center space-y-3 pt-2">
          {/* Dual Icon Badge (Telegram + PrimeBox) */}
          <div className="relative">
            <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-[#0088cc] via-[#229ED9] to-[#2AABEE] p-0.5 shadow-xl shadow-sky-500/20 flex items-center justify-center">
              <div className="w-full h-full rounded-[14px] bg-[#0c1a24] flex items-center justify-center">
                <Send className="w-9 h-9 text-[#2AABEE] -rotate-12 translate-x-0.5" />
              </div>
            </div>
            {/* Red Prime Badge on bottom right */}
            <div className="absolute -bottom-2 -right-2 bg-red-600 border-2 border-[#0f0f0f] rounded-full p-1 shadow-lg shadow-red-600/50">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold">
              <Bell className="w-3.5 h-3.5" />
              <span>{settings.language === 'ar' ? 'القناة الرسمية المعتمدة' : (settings.language === 'es' ? 'Canal Oficial de Telegram' : 'Official Telegram Channel')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-heading">
              {settings.language === 'ar' ? 'انضم إلى مجتمع برايم بوكس' : (settings.language === 'es' ? 'Únete a la Comunidad PrimeBox' : 'Join PrimeBox Community')}
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xs mx-auto">
              {settings.language === 'ar'
                ? 'اشترك في قناة التليجرام الرسمية للحصول على أحدث الأفلام، الحلقات اليومية، وتطبيق الهاتف بروابط مباشرة.'
                : (settings.language === 'es'
                  ? 'Suscríbete a nuestro canal para recibir las últimas películas, episodios y descargas directas de la app.'
                  : 'Subscribe to our official Telegram channel for direct movie updates, daily episodes, and app downloads.')}
            </p>
          </div>
        </div>

        {/* Features List */}
        <div className="bg-[#181818]/80 border border-white/5 rounded-2xl p-4 space-y-2.5 text-xs text-gray-200">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0" />
            <span>{settings.language === 'ar' ? 'إشعارات فورية بكل فيلم أو مسلسل جديد يضاف' : (settings.language === 'es' ? 'Notificaciones instantáneas de nuevos estrenos' : 'Instant notifications on new movie & show releases')}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0" />
            <span>{settings.language === 'ar' ? 'روابط مباشرة لتحميل تطبيق PrimeBox للأندرويد' : (settings.language === 'es' ? 'Enlaces directos para descargar la app en Android' : 'Direct APK download links for Android and TV')}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0" />
            <span>{settings.language === 'ar' ? 'سيرفرات احتياطية وروابط بث مباشر لمباريات اليوم' : (settings.language === 'es' ? 'Servidores de respaldo y transmisiones de fútbol' : 'Backup live servers for today’s sports matches')}</span>
          </div>
        </div>

        {/* Action CTA Buttons */}
        <div className="space-y-3 pt-1">
          <button
            onClick={handleJoinTelegram}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-red-600 via-red-500 to-rose-600 hover:from-red-500 hover:to-rose-500 active:scale-[0.98] text-white font-black text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl shadow-red-600/30 border border-red-400/30 transition-all cursor-pointer"
          >
            <Send className="w-5 h-5 -rotate-12" />
            <span>{settings.language === 'ar' ? 'انضم للقناة الآن @airx4' : (settings.language === 'es' ? 'Unirse al Canal @airx4' : 'Join Telegram @airx4')}</span>
            <ExternalLink className="w-4 h-4 opacity-80" />
          </button>

          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl text-gray-400 hover:text-white text-xs font-bold bg-transparent hover:bg-white/5 transition-all text-center cursor-pointer"
          >
            {settings.language === 'ar' ? 'المتابعة إلى الموقع وتصفح الأفلام' : (settings.language === 'es' ? 'Continuar navegando' : 'Continue browsing')}
          </button>
        </div>
      </div>
    </div>
  );
};

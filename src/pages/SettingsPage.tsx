import React, { useState } from 'react';
import {
  Settings,
  Tv,
  Trash2,
  Bookmark,
  Clock,
  Sparkles,
  Check,
  RefreshCw,
  Info,
  PlaySquare,
  Send,
  Globe,
  Palette,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { translations, AppLanguage, AppTheme } from '../translations';

interface SettingsPageProps {
  isTvMode: boolean;
  onToggleTvMode: () => void;
  favoritesCount: number;
  watchHistoryCount: number;
  onClearHistory: () => void;
  onNavigateTab: (tab: string) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  isTvMode,
  onToggleTvMode,
  favoritesCount,
  watchHistoryCount,
  onClearHistory,
  onNavigateTab,
}) => {
  const { settings, updateSetting, resetToDefaults, savedNotice } = useSettings();
  const t = translations[settings.language] || translations.ar;

  const [serverHealth, setServerHealth] = useState<'checking' | 'healthy' | 'warning'>('healthy');
  const [clearedNotice, setClearedNotice] = useState<string | null>(null);

  const handleClearHistoryConfirm = () => {
    onClearHistory();
    setClearedNotice(t.historyCleared);
    setTimeout(() => setClearedNotice(null), 3000);
  };

  const checkServerStatus = async () => {
    setServerHealth('checking');
    try {
      const res = await fetch('/api/categories');
      if (res.ok) {
        setServerHealth('healthy');
      } else {
        setServerHealth('warning');
      }
    } catch {
      setServerHealth('warning');
    }
  };

  const themeOptions: { id: AppTheme; label: string; color: string; bg: string }[] = [
    { id: 'dark-cinema', label: t.themeCinemaRed, color: '#dc2626', bg: '#050505' },
    { id: 'midnight-blue', label: t.themeMidnightBlue, color: '#2563eb', bg: '#040914' },
    { id: 'emerald-obsidian', label: t.themeEmeraldObsidian, color: '#059669', bg: '#020f0a' },
    { id: 'deep-purple', label: t.themeDeepPurple, color: '#7c3aed', bg: '#090414' },
    { id: 'pure-black', label: t.themePureBlack, color: '#e11d48', bg: '#000000' },
  ];

  const languageOptions: { id: AppLanguage; label: string; sub: string; flag: string }[] = [
    { id: 'ar', label: 'العربية', sub: 'Arabic', flag: '🇸🇦' },
    { id: 'en', label: 'English', sub: 'الإنجليزية', flag: '🇬🇧' },
    { id: 'es', label: 'Español', sub: 'الإسبانية', flag: '🇪🇸' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-6 sm:space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-4 sm:pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-red-700 via-red-600 to-rose-500 flex items-center justify-center text-white shadow-lg shadow-red-600/30 shrink-0">
            <Settings className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white font-heading">
              {t.settings} {t.appName}
            </h1>
            <p className="text-[11px] sm:text-xs text-gray-400">
              {settings.language === 'ar'
                ? 'تخصيص كامل للغة، المظهر، مشغل الفيديو، والأداء الفائق'
                : (settings.language === 'es'
                  ? 'Personalización completa de idioma, temas, reproductor y rendimiento'
                  : 'Complete customization of language, themes, video playback, and performance')}
            </p>
          </div>
        </div>

        {/* Reset & Server Status */}
        <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-start">
          <button
            onClick={resetToDefaults}
            data-tv-focus="true"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold border border-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{settings.language === 'ar' ? 'استعادة الافتراضي' : (settings.language === 'es' ? 'Restablecer' : 'Reset Defaults')}</span>
          </button>

          <div className="flex items-center gap-2 bg-[#121212] px-3 py-1.5 rounded-xl border border-white/5">
            <span
              className={`w-2 h-2 rounded-full ${
                serverHealth === 'healthy'
                  ? 'bg-emerald-500 shadow-md shadow-emerald-500/50 animate-pulse'
                  : 'bg-red-500'
              }`}
            />
            <span className="text-xs font-bold text-gray-200">
              {serverHealth === 'healthy'
                ? (settings.language === 'ar' ? 'السيرفرات متصلة' : (settings.language === 'es' ? 'Servidores en Línea' : 'Servers Online'))
                : (settings.language === 'ar' ? 'جاري الفحص...' : (settings.language === 'es' ? 'Comprobando...' : 'Checking...'))}
            </span>
            <button
              onClick={checkServerStatus}
              aria-label="Refresh status"
              className="p-0.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${serverHealth === 'checking' ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Save / Action Notices */}
      {savedNotice && (
        <div className="p-3 rounded-xl bg-red-600/20 border border-red-500/40 text-red-300 text-xs font-bold flex items-center gap-2 animate-in fade-in duration-200">
          <Check className="w-4 h-4 text-red-400" />
          <span>{t.settingsSaved}</span>
        </div>
      )}

      {clearedNotice && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-in fade-in duration-200">
          <Check className="w-4 h-4" />
          <span>{clearedNotice}</span>
        </div>
      )}

      {/* Grid of Settings Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* 1. Language Selection (Real Translation) */}
        <div className="bg-[#0e0e0e] border border-white/5 rounded-2xl p-4 sm:p-5 space-y-4 shadow-lg">
          <div className="flex items-center gap-2.5 text-red-400">
            <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
            <h2 className="text-sm sm:text-base font-bold text-white font-heading">{t.language}</h2>
          </div>

          <div className="space-y-2 pt-1">
            <label className="text-xs font-bold text-gray-300 block">{t.selectLanguage}:</label>
            <div className="grid grid-cols-3 gap-2.5">
              {languageOptions.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => updateSetting('language', lang.id)}
                  data-tv-focus="true"
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    settings.language === lang.id
                      ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-600/25 scale-[1.02]'
                      : 'bg-white/5 text-gray-300 border-white/5 hover:bg-white/10'
                  }`}
                >
                  <span className="text-base">{lang.flag}</span>
                  <span className="font-heading">{lang.label}</span>
                  <span className="text-[10px] opacity-70 font-normal">{lang.sub}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Theme & Appearance (Real Themes) */}
        <div className="bg-[#0e0e0e] border border-white/5 rounded-2xl p-4 sm:p-5 space-y-4 shadow-lg">
          <div className="flex items-center gap-2.5 text-rose-400">
            <Palette className="w-4 h-4 sm:w-5 sm:h-5" />
            <h2 className="text-sm sm:text-base font-bold text-white font-heading">{t.appearance}</h2>
          </div>

          <div className="space-y-2 pt-1">
            <label className="text-xs font-bold text-gray-300 block">{t.selectTheme}:</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {themeOptions.map((th) => (
                <button
                  key={th.id}
                  onClick={() => updateSetting('theme', th.id)}
                  data-tv-focus="true"
                  className={`p-2.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-2.5 cursor-pointer text-left ${
                    settings.theme === th.id
                      ? 'bg-white/10 text-white border-red-500/80 shadow-md'
                      : 'bg-white/5 text-gray-300 border-white/5 hover:bg-white/10'
                  }`}
                >
                  <div
                    className="w-4 h-4 rounded-full border border-white/30 shrink-0 shadow-sm"
                    style={{ backgroundColor: th.color }}
                  />
                  <span className="truncate flex-1">{th.label}</span>
                  {settings.theme === th.id && <Check className="w-3.5 h-3.5 text-red-400" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Video Player Settings */}
        <div className="bg-[#0e0e0e] border border-white/5 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2.5 text-red-400">
            <PlaySquare className="w-4 h-4 sm:w-5 sm:h-5" />
            <h2 className="text-sm sm:text-base font-bold text-white font-heading">{t.videoSettings}</h2>
          </div>

          <div className="space-y-4 pt-1">
            {/* Default Quality */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-300 block">
                {t.defaultQuality}:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: '1080p', label: '1080p FHD' },
                  { id: '720p', label: '720p HD' },
                  { id: '480p', label: '480p SD' },
                ].map((q) => (
                  <button
                    key={q.id}
                    onClick={() => updateSetting('defaultQuality', q.id as any)}
                    data-tv-focus="true"
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      settings.defaultQuality === q.id
                        ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-600/20'
                        : 'bg-white/5 text-gray-300 border-white/5 hover:bg-white/10'
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            {/* HLS Hardware Acceleration */}
            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <div>
                <span className="text-xs font-bold text-white block">
                  {t.hlsBoost}
                </span>
                <span className="text-[11px] text-gray-400">
                  {t.hlsBoostDesc}
                </span>
              </div>
              <button
                onClick={() => updateSetting('hlsBoost', !settings.hlsBoost)}
                data-tv-focus="true"
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  settings.hlsBoost ? 'bg-red-600' : 'bg-white/20'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.hlsBoost ? (settings.language === 'ar' ? '-translate-x-5' : 'translate-x-5') : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Auto Play Next */}
            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <div>
                <span className="text-xs font-bold text-white block">
                  {t.autoPlayNext}
                </span>
                <span className="text-[11px] text-gray-400">
                  {t.autoPlayNextDesc}
                </span>
              </div>
              <button
                onClick={() => updateSetting('autoPlayNext', !settings.autoPlayNext)}
                data-tv-focus="true"
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  settings.autoPlayNext ? 'bg-red-600' : 'bg-white/20'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.autoPlayNext ? (settings.language === 'ar' ? '-translate-x-5' : 'translate-x-5') : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Auto Skip Intro */}
            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <div>
                <span className="text-xs font-bold text-white block">
                  {t.autoSkipIntro}
                </span>
                <span className="text-[11px] text-gray-400">
                  {t.autoSkipIntroDesc}
                </span>
              </div>
              <button
                onClick={() => updateSetting('autoSkipIntro', !settings.autoSkipIntro)}
                data-tv-focus="true"
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  settings.autoSkipIntro ? 'bg-red-600' : 'bg-white/20'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.autoSkipIntro ? (settings.language === 'ar' ? '-translate-x-5' : 'translate-x-5') : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Low Power Mode */}
            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <div>
                <span className="text-xs font-bold text-white block flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.lowPowerMode}</span>
                </span>
                <span className="text-[11px] text-gray-400">
                  {t.lowPowerModeDesc}
                </span>
              </div>
              <button
                onClick={() => updateSetting('lowPowerMode', !settings.lowPowerMode)}
                data-tv-focus="true"
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  settings.lowPowerMode ? 'bg-red-600' : 'bg-white/20'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.lowPowerMode ? (settings.language === 'ar' ? '-translate-x-5' : 'translate-x-5') : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* 4. Smart TV & Remote Mode */}
        <div className="bg-[#0e0e0e] border border-white/5 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2.5 text-rose-400">
            <Tv className="w-4 h-4 sm:w-5 sm:h-5" />
            <h2 className="text-sm sm:text-base font-bold text-white font-heading">{t.smartTvMode}</h2>
          </div>

          <div className="space-y-4 pt-1">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">
                  {t.smartTvMode}
                </span>
                <span className="text-[11px] text-gray-400">
                  {t.smartTvModeDesc}
                </span>
              </div>
              <button
                onClick={onToggleTvMode}
                data-tv-focus="true"
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  isTvMode ? 'bg-red-600' : 'bg-white/20'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    isTvMode ? (settings.language === 'ar' ? '-translate-x-5' : 'translate-x-5') : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="p-3 bg-red-950/25 border border-red-500/20 rounded-xl space-y-1.5 text-xs text-red-200">
              <div className="flex items-center gap-1.5 font-bold text-red-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{settings.language === 'ar' ? 'اختصارات التحكم بالريموت:' : (settings.language === 'es' ? 'Atajos del Control Remoto:' : 'D-Pad & Keyboard Controls:')}</span>
              </div>
              <ul className="space-y-1 text-[11px] text-gray-300 pr-4 list-disc">
                <li>{settings.language === 'ar' ? 'الأسهم: للتنقل السريع بين العناصر' : (settings.language === 'es' ? 'Flechas: Navegación fluida' : 'Arrow Keys: Navigate smoothly between media')}</li>
                <li>{settings.language === 'ar' ? 'Enter / OK: لاختيار العنصر أو بدء التشغيل' : (settings.language === 'es' ? 'Enter / OK: Seleccionar o reproducir' : 'Enter / OK: Select or play media')}</li>
                <li>{settings.language === 'ar' ? 'Escape / Back: للرجوع للخلف' : (settings.language === 'es' ? 'Escape / Back: Volver atrás' : 'Escape / Back: Return to previous screen')}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 5. Data & Storage Management */}
        <div className="bg-[#0e0e0e] border border-white/5 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2.5 text-red-400">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
            <h2 className="text-sm sm:text-base font-bold text-white font-heading">{t.dataManagement}</h2>
          </div>

          <div className="space-y-3 pt-1">
            {/* Watch History */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
              <div>
                <span className="text-xs font-bold text-white block">{t.watchHistory}</span>
                <span className="text-[11px] text-gray-400">
                  {watchHistoryCount > 0
                    ? `${watchHistoryCount} ${settings.language === 'ar' ? 'أعمال قيد المشاهدة' : (settings.language === 'es' ? 'elementos en historial' : 'items in history')}`
                    : (settings.language === 'ar' ? 'لا يوجد عناصر مسجلة' : (settings.language === 'es' ? 'Sin historial aún' : 'No history yet'))}
                </span>
              </div>
              {watchHistoryCount > 0 && (
                <button
                  onClick={handleClearHistoryConfirm}
                  data-tv-focus="true"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-400 text-xs font-bold border border-red-500/30 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.clearHistory}</span>
                </button>
              )}
            </div>

            {/* Favorites */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
              <div>
                <span className="text-xs font-bold text-white block">{t.savedFavorites}</span>
                <span className="text-[11px] text-gray-400">
                  {favoritesCount > 0
                    ? `${favoritesCount} ${settings.language === 'ar' ? 'أعمال مفضلة' : (settings.language === 'es' ? 'favoritos guardados' : 'favorites saved')}`
                    : (settings.language === 'ar' ? 'قائمتك فارغة' : (settings.language === 'es' ? 'Lista vacía' : 'Empty'))}
                </span>
              </div>
              <button
                onClick={() => onNavigateTab('favorites')}
                data-tv-focus="true"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300 text-xs font-bold border border-red-500/30 transition-colors cursor-pointer"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{t.favorites}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 6. About PrimeBox */}
        <div className="bg-[#0e0e0e] border border-white/5 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2.5 text-red-400">
            <Info className="w-4 h-4 sm:w-5 sm:h-5" />
            <h2 className="text-sm sm:text-base font-bold text-white font-heading">{t.aboutApp}</h2>
          </div>

          <div className="space-y-2 pt-1 text-xs text-gray-300">
            <div className="flex items-center justify-between py-1.5 border-b border-white/5">
              <span className="text-gray-400">{t.appVersion}:</span>
              <span className="font-mono font-bold text-red-400">PrimeBox Ultra v3.5 Multilingual</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-white/5">
              <span className="text-gray-400">{t.telegramChannel}:</span>
              <a
                href="https://t.me/airx4"
                target="_blank"
                rel="noreferrer"
                className="text-red-400 hover:text-red-300 font-bold flex items-center gap-1"
              >
                <Send className="w-3 h-3" />
                <span>t.me/airx4</span>
              </a>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-white/5">
              <span className="text-gray-400">{t.streamingSpeed}:</span>
              <span className="text-emerald-400 font-bold">Cloud Direct HLS Fast Route</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-gray-400">{t.supportedDevices}:</span>
              <span className="text-gray-200">Android, iOS, Tablets, PC, Smart TVs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import { useState, useEffect } from 'react';
import { AppLanguage, AppTheme } from '../translations';

export interface AppSettings {
  language: AppLanguage;
  theme: AppTheme;
  defaultQuality: '1080p' | '720p' | '480p' | 'auto';
  autoPlayNext: boolean;
  hlsBoost: boolean;
  autoSkipIntro: boolean;
  lowPowerMode: boolean; // For weak phones: disables heavy blurs and glow
  saveWatchHistory: boolean;
  subtitleSize: 'small' | 'medium' | 'large';
  themeDensity: 'compact' | 'comfortable';
}

const SETTINGS_STORAGE_KEY = 'primebox_user_settings';

const defaultSettings: AppSettings = {
  language: 'ar',
  theme: 'dark-cinema',
  defaultQuality: '1080p',
  autoPlayNext: true,
  hlsBoost: true,
  autoSkipIntro: false,
  lowPowerMode: false,
  saveWatchHistory: true,
  subtitleSize: 'medium',
  themeDensity: 'compact',
};

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (stored) {
        return { ...defaultSettings, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn('Failed to parse stored settings', e);
    }
    return defaultSettings;
  });

  const [savedNotice, setSavedNotice] = useState(false);

  // Apply theme & language direction directly to document root
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', settings.theme);
    root.setAttribute('lang', settings.language);
    root.setAttribute('dir', settings.language === 'ar' ? 'rtl' : 'ltr');

    // Dynamic accent color classes / CSS variables
    if (settings.theme === 'midnight-blue') {
      root.style.setProperty('--accent-primary', '#2563eb');
      root.style.setProperty('--accent-glow', 'rgba(37, 99, 235, 0.3)');
      root.style.setProperty('--bg-main', '#040914');
    } else if (settings.theme === 'emerald-obsidian') {
      root.style.setProperty('--accent-primary', '#059669');
      root.style.setProperty('--accent-glow', 'rgba(5, 150, 105, 0.3)');
      root.style.setProperty('--bg-main', '#020f0a');
    } else if (settings.theme === 'deep-purple') {
      root.style.setProperty('--accent-primary', '#7c3aed');
      root.style.setProperty('--accent-glow', 'rgba(124, 58, 237, 0.3)');
      root.style.setProperty('--bg-main', '#090414');
    } else if (settings.theme === 'pure-black') {
      root.style.setProperty('--accent-primary', '#e11d48');
      root.style.setProperty('--accent-glow', 'rgba(225, 29, 72, 0.15)');
      root.style.setProperty('--bg-main', '#000000');
    } else {
      // Default: dark-cinema red
      root.style.setProperty('--accent-primary', '#dc2626');
      root.style.setProperty('--accent-glow', 'rgba(220, 38, 38, 0.3)');
      root.style.setProperty('--bg-main', '#050505');
    }
  }, [settings.theme, settings.language]);

  // Save to localStorage whenever settings change
  const updateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings((prev) => {
      const updated = { ...prev, [key]: value };
      try {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save settings to localStorage', e);
      }
      return updated;
    });

    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const updateAllSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      try {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save settings', e);
      }
      return updated;
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const resetToDefaults = () => {
    setSettings(defaultSettings);
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(defaultSettings));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return {
    settings,
    updateSetting,
    updateAllSettings,
    resetToDefaults,
    savedNotice,
  };
}

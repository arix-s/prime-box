import React from 'react';
import { Monitor, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface TvRemoteGuideProps {
  isVisible: boolean;
  onExit: () => void;
}

export const TvRemoteGuide: React.FC<TvRemoteGuideProps> = ({
  isVisible,
  onExit,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40 bg-[#090b10]/90 backdrop-blur-xl border border-amber-500/40 px-5 py-2.5 rounded-2xl shadow-2xl shadow-amber-500/10 flex items-center gap-6 text-xs text-gray-200">
      <div className="flex items-center gap-2 text-amber-400 font-bold">
        <Monitor className="w-4 h-4" />
        <span>{t.smartTvActive}</span>
      </div>

      <div className="hidden sm:flex items-center gap-4 text-gray-300 font-medium">
        <div className="flex items-center gap-1">
          <div className="flex items-center bg-white/10 px-1.5 py-0.5 rounded border border-white/10 text-[10px]">
            <ArrowRight className="w-3 h-3" />
            <ArrowLeft className="w-3 h-3" />
            <ArrowUp className="w-3 h-3" />
            <ArrowDown className="w-3 h-3" />
          </div>
          <span>{t.navigate}</span>
        </div>

        <div className="flex items-center gap-1">
          <span className="bg-white/10 px-1.5 py-0.5 rounded border border-white/10 text-[10px] font-mono">
            OK / Enter
          </span>
          <span>{t.select}</span>
        </div>

        <div className="flex items-center gap-1">
          <span className="bg-white/10 px-1.5 py-0.5 rounded border border-white/10 text-[10px] font-mono">
            Back / Esc
          </span>
          <span>{t.back}</span>
        </div>
      </div>

      <button
        onClick={onExit}
        className="px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white text-[11px] font-bold transition-all border border-white/10 cursor-pointer"
      >
        {t.exitTvMode}
      </button>
    </div>
  );
};

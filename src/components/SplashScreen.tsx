import React, { useState, useEffect } from 'react';
import { Sparkles, Film, Zap, ChevronLeft } from 'lucide-react';
import { PrimeBoxLogo } from './PrimeBoxLogo';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(15);
  const [statusText, setStatusText] = useState('تهيئة سيرفرات البث الفائقة...');
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setProgress(45);
      setStatusText('تحميل أحدث الأفلام والمسلسلات...');
    }, 500);

    const t2 = setTimeout(() => {
      setProgress(85);
      setStatusText('تجهيز جدول مباريات اليوم والبث الحي...');
    }, 1100);

    const t3 = setTimeout(() => {
      setProgress(100);
      setStatusText('مرحباً بك في برايم بوكس');
    }, 1600);

    const t4 = setTimeout(() => {
      setIsFadingOut(true);
    }, 2000);

    const t5 = setTimeout(() => {
      onFinish();
    }, 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#040404] text-white p-6 transition-opacity duration-500 ease-out select-none ${
        isFadingOut ? 'opacity-0 pointer-events-none scale-105 transition-all duration-500' : 'opacity-100'
      }`}
    >
      {/* Ambient Red Cinema Radial Background Lights */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-red-600/20 blur-[130px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-rose-600/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Top Bar with Skip Button */}
      <div className="w-full max-w-md flex items-center justify-between pt-2 relative z-10">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-400">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span>PrimeBox Ultra v2.5</span>
        </div>

        <button
          onClick={onFinish}
          className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-white px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all active:scale-95"
        >
          <span>تخطي</span>
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Centered Hero Logo and Title */}
      <div className="flex flex-col items-center text-center space-y-6 relative z-10 my-auto">
        {/* Glowing Logo Card */}
        <div className="relative group">
          {/* Logo Frame glow */}
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-b from-[#181818] to-[#0c0c0c] border border-red-500/30 p-5 flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.25)] relative overflow-hidden">
            {/* Shimmer sweep effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-full animate-shimmer" />

            <PrimeBoxLogo size="hero" showText={false} />
          </div>
        </div>

        {/* Brand Text */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
            <span className="text-white drop-shadow-[0_2px_15px_rgba(255,255,255,0.3)]">PRIME</span>
            <span className="text-red-600 drop-shadow-[0_0_25px_rgba(220,38,38,0.7)] ml-2">BOX</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 font-medium tracking-wide">
            منصة السينما الحصرية، المسلسلات، وبث المباريات المباشر
          </p>
        </div>

        {/* Feature Highlights Pills */}
        <div className="flex items-center gap-2 pt-2">
          <span className="px-3 py-1 rounded-full bg-red-950/40 border border-red-500/30 text-red-300 text-[11px] font-bold">
            دقة 1080p FHD
          </span>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-[11px] font-bold">
            بدون إعلانات
          </span>
          <span className="px-3 py-1 rounded-full bg-red-950/40 border border-red-500/30 text-red-300 text-[11px] font-bold">
            بث رياضي حي
          </span>
        </div>
      </div>

      {/* Bottom Progress Bar & Loading Indicator */}
      <div className="w-full max-w-sm space-y-3 relative z-10 pb-4">
        <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
          <span className="truncate max-w-[240px] text-gray-300">{statusText}</span>
          <span className="font-mono font-bold text-red-400">{progress}%</span>
        </div>

        {/* Progress Track */}
        <div className="w-full h-1.5 bg-[#151515] rounded-full overflow-hidden border border-white/5">
          <div
            className="h-full bg-gradient-to-r from-red-700 via-red-500 to-rose-400 rounded-full transition-all duration-500 ease-out shadow-[0_0_15px_rgba(239,68,68,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

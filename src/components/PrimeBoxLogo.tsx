import React from 'react';

interface PrimeBoxLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  showText?: boolean;
  className?: string;
}

export const PrimeBoxLogo: React.FC<PrimeBoxLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
}) => {
  const iconSizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
    hero: 'w-28 h-28 sm:w-36 sm:h-36',
  };

  const textClassMap = {
    xs: 'text-sm',
    sm: 'text-base',
    md: 'text-lg sm:text-xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-3xl sm:text-4xl',
    hero: 'text-4xl sm:text-6xl tracking-wider',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {/* 3D Icon Container */}
      <div className={`relative ${iconSizeMap[size]} shrink-0 flex items-center justify-center`}>
        {/* Ambient Red Neon Glow */}
        <div className="absolute inset-0 bg-red-600/30 blur-xl rounded-full scale-125 pointer-events-none" />

        {/* Crisp Vector Rendering of the 3D Prime Box Logo */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-[0_10px_20px_rgba(220,38,38,0.35)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Silver / Chrome Linear Gradient for the 3D P */}
            <linearGradient id="silverGloss" x1="20" y1="20" x2="160" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor="#E2E8F0" />
              <stop offset="65%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>

            {/* Dark Metallic Shadow for P folding */}
            <linearGradient id="silverShadow" x1="40" y1="90" x2="80" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>

            {/* Vibrant Ruby Red Gradient for the Play Arrow */}
            <linearGradient id="rubyRed" x1="90" y1="60" x2="185" y2="135" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF1E38" />
              <stop offset="50%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#9F1239" />
            </linearGradient>

            {/* Specular Highlight */}
            <linearGradient id="playHighlight" x1="120" y1="70" x2="170" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFA4B0" />
              <stop offset="100%" stopColor="#E11D48" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Red Play Arrow (Right Wing) */}
          <path
            d="M 98 122 L 158 80 C 167 74 176 81 174 91 L 160 102 C 158 104 156 106 153 108 L 102 136 C 96 139 92 135 94 129 Z"
            fill="url(#rubyRed)"
            filter="drop-shadow(0 4px 10px rgba(225,29,72,0.6))"
          />
          <path
            d="M 100 120 L 156 82 C 163 77 170 82 168 89 L 140 106 Z"
            fill="url(#playHighlight)"
            opacity="0.75"
          />

          {/* Upper P Curve (Silver Metallic 3D Ribbon) */}
          <path
            d="M 68 40 C 95 38 142 42 144 80 C 146 112 108 120 78 120 L 78 78 C 96 78 116 76 116 68 C 116 60 98 58 76 58 Z"
            fill="url(#silverGloss)"
            filter="drop-shadow(0 4px 6px rgba(0,0,0,0.4))"
          />

          {/* Left Vertical P Stem with 3D Bevel and Fold */}
          <path
            d="M 46 45 L 76 40 L 76 120 L 52 160 C 48 166 42 162 44 154 L 56 116 L 46 116 Z"
            fill="url(#silverGloss)"
          />

          {/* Inner Shadow fold on P */}
          <path
            d="M 56 116 L 76 120 L 52 160 Z"
            fill="url(#silverShadow)"
            opacity="0.85"
          />

          {/* Highlight Rim on P top */}
          <path
            d="M 50 45 Q 90 38 140 46"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.8"
          />
        </svg>
      </div>

      {/* Typography: PRIME (Silver/White) + BOX (Bright Red) */}
      {showText && (
        <div className="flex flex-col justify-center text-right leading-none">
          <div className={`font-black font-heading tracking-tight flex items-center gap-1.5 ${textClassMap[size]}`}>
            <span className="text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]">PRIME</span>
            <span className="text-red-600 font-extrabold drop-shadow-[0_2px_12px_rgba(220,38,38,0.6)]">BOX</span>
          </div>
          {size !== 'xs' && size !== 'sm' && (
            <span className="text-[10px] sm:text-xs text-gray-400 font-semibold tracking-widest uppercase mt-0.5">
              سينما • مسلسلات • بث مباشر
            </span>
          )}
        </div>
      )}
    </div>
  );
};

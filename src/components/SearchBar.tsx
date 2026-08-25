import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  onClear: () => void;
  isLoading?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onClear,
  isLoading = false,
  placeholder,
  autoFocus = false,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;
  const isRtl = settings.language === 'ar';

  const [localValue, setLocalValue] = useState(value);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const activePlaceholder = placeholder || t.searchPlaceholder;

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Debounce user keystrokes by 350ms
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [localValue, onChange, value]);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder={activePlaceholder}
          autoFocus={autoFocus}
          data-tv-focus="true"
          className={`w-full py-3.5 sm:py-4 rounded-2xl bg-[#0e0e0e] text-white placeholder-gray-500 border border-white/10 focus:border-red-600 focus:ring-2 focus:ring-red-600/30 text-sm sm:text-base font-medium transition-all shadow-xl outline-none ${
            isRtl ? 'pr-12 pl-12' : 'pl-12 pr-12'
          }`}
        />

        {/* Search Icon */}
        <div className={`absolute text-gray-400 pointer-events-none ${isRtl ? 'right-4' : 'left-4'}`}>
          <Search className="w-5 h-5 text-gray-400" />
        </div>

        {/* Clear / Loading Action */}
        <div className={`absolute flex items-center gap-2 ${isRtl ? 'left-4' : 'right-4'}`}>
          {isLoading && (
            <Loader2 className="w-5 h-5 text-red-500 animate-spin" />
          )}

          {localValue && !isLoading && (
            <button
              onClick={() => {
                setLocalValue('');
                onClear();
                inputRef.current?.focus();
              }}
              data-tv-focus="true"
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
              aria-label={t.clearSearch}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

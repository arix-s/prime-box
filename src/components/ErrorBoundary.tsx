import React, { ReactNode } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { translations, AppLanguage } from '../translations';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('PrimeBox caught error:', error, errorInfo);
  }

  override render() {
    if (this.state.hasError) {
      let lang: AppLanguage = 'ar';
      try {
        const stored = localStorage.getItem('primebox_settings');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.language && translations[parsed.language as AppLanguage]) {
            lang = parsed.language as AppLanguage;
          }
        }
      } catch {
        lang = 'ar';
      }
      const t = translations[lang] || translations.ar;

      return (
        <div className="min-h-[40vh] flex flex-col items-center justify-center p-6 text-center space-y-4 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-red-950/50 border border-red-500/40 flex items-center justify-center text-red-400 shadow-xl shadow-red-950/50">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-white font-heading">{t.unexpectedError}</h2>
          <p className="text-xs text-gray-400">
            {t.errorSubtitle}
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-600/30 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{t.retry}</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}


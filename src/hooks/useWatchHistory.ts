import { useState, useCallback } from 'react';
import { WatchHistoryItem, MediaItem } from '../types';

export function useWatchHistory() {
  const [history, setHistory] = useState<WatchHistoryItem[]>(() => {
    try {
      const data = localStorage.getItem('cinema_watch_history');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<MediaItem[]>(() => {
    try {
      const data = localStorage.getItem('cinema_favorites');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  const saveProgress = useCallback((item: {
    mediaId: string;
    type: 'movie' | 'series' | 'match';
    title: string;
    poster: string;
    backdrop?: string;
    seasonNumber?: number;
    episodeNumber?: number;
    progressSeconds: number;
    durationSeconds: number;
  }) => {
    setHistory(prev => {
      const filtered = prev.filter(h => h.mediaId !== item.mediaId);
      const updated: WatchHistoryItem[] = [
        {
          ...item,
          lastWatchedAt: Date.now(),
        },
        ...filtered,
      ].slice(0, 30);

      try {
        localStorage.setItem('cinema_watch_history', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save watch history', e);
      }
      return updated;
    });
  }, []);

  const toggleFavorite = useCallback((item: MediaItem) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.id === item.id);
      let updated: MediaItem[];
      if (exists) {
        updated = prev.filter(f => f.id !== item.id);
      } else {
        updated = [item, ...prev];
      }
      try {
        localStorage.setItem('cinema_favorites', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save favorites', e);
      }
      return updated;
    });
  }, []);

  const addFavorite = useCallback((item: MediaItem) => {
    setFavorites(prev => {
      if (prev.some(f => f.id === item.id)) return prev;
      const updated = [item, ...prev];
      try {
        localStorage.setItem('cinema_favorites', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }, []);

  const removeFavorite = useCallback((id: string) => {
    setFavorites(prev => {
      const updated = prev.filter(f => f.id !== id);
      try {
        localStorage.setItem('cinema_favorites', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }, []);

  const isFavorite = useCallback((id: string) => {
    return favorites.some(f => f.id === id);
  }, [favorites]);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem('cinema_watch_history');
    } catch {}
  }, []);

  return {
    history,
    watchHistory: history,
    favorites,
    saveProgress,
    toggleFavorite,
    addFavorite,
    removeFavorite,
    isFavorite,
    clearHistory,
  };
}

import { useEffect, useState, useCallback } from 'react';

interface SpatialNavOptions {
  enabled?: boolean;
  onBack?: () => void;
}

export function useSpatialNav(options?: SpatialNavOptions) {
  const [isTvMode, setIsTvMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('cinema_tv_mode');
      if (saved !== null) return saved === 'true';
      // Auto-detect Smart TV user agents or large display width
      const ua = navigator.userAgent.toLowerCase();
      const isTvUA = ua.includes('smart-tv') || ua.includes('tizen') || ua.includes('webos') || ua.includes('googletv') || ua.includes('appletv');
      return isTvUA;
    } catch {
      return false;
    }
  });

  const enabled = options?.enabled !== undefined ? options.enabled : isTvMode;

  const toggleTvMode = useCallback(() => {
    setIsTvMode(prev => {
      const next = !prev;
      localStorage.setItem('cinema_tv_mode', String(next));
      return next;
    });
  }, []);

  useEffect(() => {
    if (enabled) {
      document.body.classList.add('tv-mode');
    } else {
      document.body.classList.remove('tv-mode');
    }
  }, [enabled]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Keys: ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Enter, Escape, Backspace
      const isNavKey = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Escape', 'Backspace'].includes(e.key);
      if (!isNavKey) return;

      const activeEl = document.activeElement as HTMLElement | null;
      const isInput = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA');

      // If typing inside an input and pressing non-escape keys, let standard input handle it
      if (isInput && !['Escape', 'Enter'].includes(e.key)) {
        return;
      }

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        navigateSpatial(e.key);
      } else if (e.key === 'Enter') {
        if (activeEl && typeof activeEl.click === 'function') {
          // let normal click happen
        }
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        // Back navigation
        if (!isInput) {
          if (options?.onBack) {
            e.preventDefault();
            options.onBack();
          } else {
            const backBtn = document.querySelector('[data-tv-back]') as HTMLElement | null;
            if (backBtn) {
              e.preventDefault();
              backBtn.click();
            }
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, options]);

  const navigateSpatial = (direction: string) => {
    const focusableSelector = 'button:not([disabled]), a[href], input:not([disabled]), [data-tv-focus="true"], [tabindex]:not([tabindex="-1"])';
    const elements = Array.from(document.querySelectorAll<HTMLElement>(focusableSelector)).filter(
      el => el.offsetParent !== null && !el.hasAttribute('disabled') && window.getComputedStyle(el).visibility !== 'hidden'
    );

    if (elements.length === 0) return;

    const currentEl = (document.activeElement as HTMLElement) || elements[0];
    const currentIndex = elements.indexOf(currentEl);

    if (currentIndex === -1) {
      elements[0].focus();
      return;
    }

    const currentRect = currentEl.getBoundingClientRect();
    const currentCenter = {
      x: currentRect.left + currentRect.width / 2,
      y: currentRect.top + currentRect.height / 2,
    };

    let bestCandidate: HTMLElement | null = null;
    let minDistance = Infinity;

    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      if (el === currentEl) continue;

      const rect = el.getBoundingClientRect();
      const center = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };

      const dx = center.x - currentCenter.x;
      const dy = center.y - currentCenter.y;

      let isAllowed = false;
      if (direction === 'ArrowRight' && dx > 15) isAllowed = true;
      if (direction === 'ArrowLeft' && dx < -15) isAllowed = true;
      if (direction === 'ArrowDown' && dy > 15) isAllowed = true;
      if (direction === 'ArrowUp' && dy < -15) isAllowed = true;

      if (isAllowed) {
        const primaryDist = (direction === 'ArrowRight' || direction === 'ArrowLeft') ? Math.abs(dx) : Math.abs(dy);
        const secondaryDist = (direction === 'ArrowRight' || direction === 'ArrowLeft') ? Math.abs(dy) : Math.abs(dx);
        const score = primaryDist + secondaryDist * 1.8;

        if (score < minDistance) {
          minDistance = score;
          bestCandidate = el;
        }
      }
    }

    if (bestCandidate) {
      bestCandidate.focus();
      bestCandidate.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    } else {
      if (direction === 'ArrowRight' || direction === 'ArrowDown') {
        const next = elements[(currentIndex + 1) % elements.length];
        next.focus();
        next.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        const prev = elements[(currentIndex - 1 + elements.length) % elements.length];
        prev.focus();
        prev.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  return { isTvMode, setIsTvMode, toggleTvMode };
}

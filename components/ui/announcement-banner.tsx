'use client';

import { useSyncExternalStore } from 'react';
import { X, Info } from 'lucide-react';

const STORAGE_KEY = 'announcement-dismissed';
let bannerListeners: Array<() => void> = [];

function subscribe(callback: () => void) {
  bannerListeners.push(callback);
  window.addEventListener('storage', callback);
  return () => {
    bannerListeners = bannerListeners.filter((cb) => cb !== callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot(): boolean {
  if (typeof window === 'undefined') return true;
  return localStorage.getItem(STORAGE_KEY) === 'true';
}

function getServerSnapshot(): boolean {
  return true;
}

export function AnnouncementBanner() {
  const isDismissed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const handleDismiss = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    bannerListeners.forEach((cb) => cb());
  };

  if (isDismissed) return null;

  return (
    <div className="relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-6">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-xs sm:text-sm text-foreground">
        <div className="flex items-center gap-2.5 min-w-0">
          <Info className="h-4 w-4 text-primary shrink-0" />
          <p className="text-muted-foreground truncate sm:text-clip">
            <strong className="font-semibold text-foreground mr-1">Continuous Menu Updates:</strong>
            Prices and timings are verified directly from Java food court stalls. Notice an outdated item? Let us know.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-primary/10 hover:text-foreground transition-colors"
          aria-label="Dismiss notice"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

'use client';

import { useSyncExternalStore } from 'react';
import { X } from 'lucide-react';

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
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
      <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card px-4 py-3 text-xs sm:text-sm">
        <p className="text-muted-foreground leading-relaxed">
          <span className="font-medium text-foreground">Verified campus menus.</span>{' '}
          Prices and stall timings are checked directly at the SRM Java food court. Spot an outdated item? Let us know.
        </p>
        <button
          type="button"
          onClick={handleDismiss}
          className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Dismiss notice"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

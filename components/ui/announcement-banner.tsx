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
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="flex items-center justify-between gap-4 rounded-sm border border-foreground/20 bg-card px-4 py-3 text-xs sm:text-sm">
        <div className="flex min-w-0 items-center gap-3">
          <span className="shrink-0 rounded-sm bg-acid px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-acid-foreground">
            LIVE
          </span>
          <p className="text-muted-foreground leading-snug">
            <span className="font-medium text-foreground">Counter-checked menus.</span>{' '}
            Prices and stall timings are verified at the SRM Java food court.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          className="shrink-0 rounded-sm p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Dismiss notice"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

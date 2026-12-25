'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useDiwali } from './use-diwali';

const DiwaliBanner = dynamic(
  () => import('./diwali-banner').then((m) => m.DiwaliBanner),
  { ssr: false }
);
const DiwaliFireworks = dynamic(
  () => import('./diwali-fireworks').then((m) => m.DiwaliFireworks),
  { ssr: false }
);
const DiwaliSparkles = dynamic(
  () => import('./diwali-sparkles').then((m) => m.DiwaliSparkles),
  { ssr: false }
);

export function DiwaliCelebration() {
  const { isActive, isMounted, remainingMs } = useDiwali();

  // If unmounted (SSR / initial hydration) or not active, render nothing & load 0 Diwali chunks
  if (!isMounted || !isActive) {
    return null;
  }

  return (
    <>
      <DiwaliBanner remainingMs={remainingMs} />
      <DiwaliSparkles />
      <DiwaliFireworks />
    </>
  );
}

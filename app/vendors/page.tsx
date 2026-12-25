import { Suspense } from 'react';
import { getVendorsWithRatings } from '@/lib/data';
import { VendorsList } from '@/components/vendors-list';

export const revalidate = 60;

export default async function VendorsPage() {
  const vendorsWithRatings = await getVendorsWithRatings();
  const vendors = vendorsWithRatings;

  const uniqueCuisines = Array.from(
    new Set(vendors.map((v) => v.cuisine_type).filter(Boolean))
  ) as string[];

  return (
    <main className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6 sm:pt-12">
        <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
          SRMIST Java Food Court · {vendors.length} Counters
        </span>
        <h1 className="mt-1 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-5xl">
          The Food Index
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Browse every stall, compare counter prices, and filter by cuisine, budget, or dietary preference.
        </p>
      </div>

      <Suspense fallback={null}>
        <VendorsList vendors={vendorsWithRatings} uniqueCuisines={uniqueCuisines} />
      </Suspense>
    </main>
  );
}

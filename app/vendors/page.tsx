import { Suspense } from 'react';
import { getVendors } from '@/lib/data';
import { VendorsList } from '@/components/vendors-list';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

interface ReviewRow {
  rating: number;
}

export default async function VendorsPage() {
  const vendors = await getVendors();

  const vendorsWithRatings = await Promise.all(
    vendors.map(async (vendor) => {
      const { data: reviews } = await supabase
        .from('reviews')
        .select('rating')
        .eq('vendor_id', vendor.id);

      const reviewList = (reviews as ReviewRow[] | null) || [];
      const avg =
        reviewList.length > 0
          ? reviewList.reduce((sum: number, r: ReviewRow) => sum + r.rating, 0) /
            reviewList.length
          : 0;

      return {
        ...vendor,
        avgRating: avg,
        reviewCount: reviewList.length,
      };
    })
  );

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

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
      <div className="mx-auto max-w-6xl px-5 pb-6 pt-10 sm:px-6 sm:pt-12">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
          Campus Food Stalls
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Browse every counter at the SRM Java food court, compare menu prices, and filter by cuisine or budget.
        </p>
      </div>

      <Suspense fallback={null}>
        <VendorsList vendors={vendorsWithRatings} uniqueCuisines={uniqueCuisines} />
      </Suspense>
    </main>
  );
}

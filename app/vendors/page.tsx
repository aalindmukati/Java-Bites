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
        .from("reviews")
        .select("rating")
        .eq("vendor_id", vendor.id);

      const reviewList = (reviews as ReviewRow[] | null) || [];
      const avg =
        reviewList.length > 0
          ? reviewList.reduce((sum: number, r: ReviewRow) => sum + r.rating, 0) / reviewList.length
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
    <main className="min-h-screen bg-background pb-20">
      <div className="mx-auto max-w-6xl px-5 pb-4 pt-10 sm:px-6 sm:pt-14">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
          Directory
        </div>
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Food Court Stalls & Menus
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
          Browse all active counters, food items, verified pricing, and student reviews across the SRM Java food court.
        </p>
      </div>

      <Suspense fallback={null}>
        <VendorsList vendors={vendorsWithRatings} uniqueCuisines={uniqueCuisines} />
      </Suspense>
    </main>
  );
}

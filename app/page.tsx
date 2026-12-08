import { getVendors } from '@/lib/data';
import { HeroGeometric } from '@/components/ui/shape-landing-hero';
import { supabase } from '@/lib/supabase';
import { AnnouncementBanner } from '@/components/ui/announcement-banner';
import { Star, MapPin, ArrowRight, Calendar } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export const dynamic = 'force-dynamic';

interface ReviewRow {
  rating: number;
}

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop';

export default async function Home() {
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

  const popularVendors = [...vendorsWithRatings]
    .sort((a, b) => b.avgRating - a.avgRating || b.reviewCount - a.reviewCount)
    .slice(0, 3);

  const heroFeaturedVendor = popularVendors[0] || vendorsWithRatings[0];

  // Stalls with real menu items priced at ₹100 or under
  const budgetVendors = vendorsWithRatings
    .filter((v) => v.menu_items && v.menu_items.some((item) => item.price <= 100))
    .map((v) => {
      const affordablePrices = (v.menu_items || [])
        .filter((item) => item.price <= 100)
        .map((item) => item.price);
      const minPrice = Math.min(...affordablePrices);
      return {
        ...v,
        minPrice,
        affordableCount: affordablePrices.length,
      };
    })
    .slice(0, 4);

  // Real cuisines from Supabase
  const uniqueCuisines = Array.from(
    new Set(vendors.map((v) => v.cuisine_type).filter(Boolean))
  ) as string[];

  return (
    <main className="min-h-screen bg-background pb-24">
      {/* 1. Editorial Hero with Search & Featured Photography */}
      <HeroGeometric vendors={vendors} featuredVendor={heroFeaturedVendor} />

      {/* 2. Restrained Notice */}
      <div className="mt-8">
        <AnnouncementBanner />
      </div>

      {/* 3. Popular Stalls */}
      <section className="mx-auto mt-14 max-w-6xl px-5 sm:px-6">
        <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-border pb-4">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
            Popular around Java
          </h2>
          <Link
            href="/vendors"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            All stalls <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {popularVendors.map((vendor) => (
            <Link
              key={vendor.id}
              href={`/vendors/${vendor.slug || vendor.id}`}
              className="group block overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/25"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                <Image
                  src={vendor.image_url || FALLBACK_IMAGE}
                  alt={vendor.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-foreground group-hover:text-primary transition-colors">
                    {vendor.name}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium tabular-nums text-foreground">
                    <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                    {vendor.avgRating > 0 ? vendor.avgRating.toFixed(1) : 'New'}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span className="truncate">{vendor.cuisine_type || 'Food Court'}</span>
                  <span className="flex shrink-0 items-center gap-1 truncate">
                    <MapPin className="h-3 w-3" />
                    {vendor.location_in_court || 'SRM Java'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Budget-Friendly Meals (Under ₹100) */}
      {budgetVendors.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-6">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-border pb-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
                Meals under ₹100
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Stalls with everyday student picks priced at ₹100 or less.
              </p>
            </div>
            <Link
              href="/vendors?budget=under100"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              See all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {budgetVendors.map((vendor) => (
              <Link
                key={vendor.id}
                href={`/vendors/${vendor.slug || vendor.id}`}
                className="group flex flex-col justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/25"
              >
                <div>
                  <div className="text-xs text-muted-foreground">
                    {vendor.cuisine_type || 'Food Stall'}
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                    {vendor.name}
                  </h3>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
                  <span className="font-semibold tabular-nums text-foreground">
                    From ₹{vendor.minPrice}
                  </span>
                  <span className="text-muted-foreground">
                    {vendor.affordableCount} items ≤ ₹100
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 5. Cuisines & Today's Mess Split */}
      <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Browse by Cuisine */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold tracking-[-0.015em] text-foreground">
              Browse by cuisine
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Jump straight to stalls serving what you&apos;re craving.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {uniqueCuisines.map((cuisine) => (
                <Link
                  key={cuisine}
                  href={`/vendors?cuisine=${encodeURIComponent(cuisine)}`}
                  className="inline-flex min-h-[36px] items-center rounded-lg border border-border bg-background px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {cuisine}
                </Link>
              ))}
            </div>
          </div>

          {/* Today's Mess */}
          <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-primary">
                <Calendar className="h-4 w-4" />
                <span>Hostel Dining</span>
              </div>
              <h2 className="mt-2 text-lg font-semibold tracking-[-0.015em] text-foreground">
                Today&apos;s Mess Schedule
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Check Breakfast, Lunch, Evening Snacks, and Dinner before deciding between the mess hall and Java.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/mess"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/25 hover:bg-secondary/50"
              >
                Open mess menu <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

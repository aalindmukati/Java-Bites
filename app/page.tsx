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

  // Real stalls with menu items priced at ₹100 or under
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
      {/* 1. Cover Story Hero */}
      <HeroGeometric
        vendors={vendors}
        featuredVendor={heroFeaturedVendor}
        cuisines={uniqueCuisines}
      />

      {/* 2. Live Notice */}
      <div className="mt-8">
        <AnnouncementBanner />
      </div>

      {/* 3. Section 01 — The Food Index (Popular Stalls) */}
      <section className="mx-auto mt-14 max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-foreground/20 pb-3">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
              01 / Campus Index
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-foreground sm:text-3xl">
              Popular around Java
            </h2>
          </div>
          <Link
            href="/vendors"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-foreground hover:text-primary transition-colors"
          >
            All stalls <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {popularVendors.map((vendor, idx) => (
            <Link
              key={vendor.id}
              href={`/vendors/${vendor.slug || vendor.id}`}
              className="group flex flex-col overflow-hidden rounded-sm border border-foreground/20 bg-card transition-colors hover:border-foreground"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-foreground/15 bg-secondary">
                {vendor.image_url ? (
                  <Image
                    src={vendor.image_url}
                    alt={vendor.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-foreground p-4 text-background">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-acid">
                      0{idx + 1} / {vendor.cuisine_type || 'Food Stall'}
                    </span>
                    <span className="font-display text-2xl font-bold uppercase">
                      {vendor.name}
                    </span>
                  </div>
                )}
                <div className="absolute left-3 top-3 rounded-sm bg-foreground/90 px-2 py-0.5 font-mono text-[10px] font-medium text-background">
                  0{idx + 1}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-foreground group-hover:text-primary transition-colors">
                    {vendor.name}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-foreground/20 bg-background px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-foreground">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    {vendor.avgRating > 0 ? vendor.avgRating.toFixed(1) : 'NEW'}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[11px] uppercase text-muted-foreground">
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

      {/* 4. Section 02 — Budget Picks (Under ₹100) */}
      {budgetVendors.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-foreground/20 pb-3">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
                02 / Student Budget
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-foreground sm:text-3xl">
                Meals under ₹100
              </h2>
            </div>
            <Link
              href="/vendors?budget=under100"
              className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-foreground hover:text-primary transition-colors"
            >
              See all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 divide-y divide-foreground/15 overflow-hidden rounded-sm border border-foreground/20 bg-card sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {budgetVendors.map((vendor) => (
              <Link
                key={vendor.id}
                href={`/vendors/${vendor.slug || vendor.id}`}
                className="group flex flex-col justify-between p-5 transition-colors hover:bg-secondary/50"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {vendor.cuisine_type || 'Food Stall'}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {vendor.name}
                  </h3>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-3 font-mono text-xs">
                  <span className="rounded-sm bg-acid px-1.5 py-0.5 font-semibold tabular-nums text-acid-foreground">
                    FROM ₹{vendor.minPrice}
                  </span>
                  <span className="text-muted-foreground">
                    {vendor.affordableCount} items
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 5. Section 03 — Cuisines & Today's Mess Spread */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Cuisines Index */}
          <div className="rounded-sm border border-foreground/20 bg-card p-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
              03 / Directory
            </span>
            <h2 className="mt-1 font-display text-xl font-bold uppercase tracking-[-0.015em] text-foreground">
              Explore by cuisine
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Filter stalls directly by what you feel like eating.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {uniqueCuisines.map((cuisine) => (
                <Link
                  key={cuisine}
                  href={`/vendors?cuisine=${encodeURIComponent(cuisine)}`}
                  className="inline-flex min-h-[38px] items-center rounded-sm border border-foreground/20 bg-background px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:border-foreground hover:bg-acid hover:text-acid-foreground"
                >
                  {cuisine}
                </Link>
              ))}
            </div>
          </div>

          {/* Today's Mess Editorial Ink Block */}
          <div className="flex flex-col justify-between rounded-sm border border-foreground bg-foreground p-6 text-background">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-acid">
                <Calendar className="h-3.5 w-3.5" />
                <span>Hostel Dining</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-[-0.02em]">
                Today&apos;s Mess Schedule
              </h2>
              <p className="mt-2 text-sm leading-relaxed opacity-80">
                Check Breakfast, Lunch, Snacks, and Dinner before deciding between the hostel mess and Java.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/mess"
                className="inline-flex h-10 items-center gap-2 rounded-sm bg-acid px-4 font-mono text-xs font-semibold uppercase tracking-wider text-acid-foreground transition-opacity hover:opacity-90"
              >
                <span>Open mess menu</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

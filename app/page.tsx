import { getVendors } from '@/lib/data';
import { HeroGeometric } from '@/components/ui/shape-landing-hero';
import { GlobalSearch } from '@/components/global-search';
import { supabase } from '@/lib/supabase';
import { AnnouncementBanner } from '@/components/ui/announcement-banner';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { Button } from '@/components/ui/button';
import { Star, MapPin, ArrowRight, ShieldCheck, Compass, UtensilsCrossed } from 'lucide-react';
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

  const featuredVendors = [...vendorsWithRatings]
    .sort((a, b) => b.avgRating - a.avgRating || b.reviewCount - a.reviewCount)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-background pb-20">
      
      {/* 1. Hero Section */}
      <HeroGeometric vendorCount={vendors.length} />

      {/* 2. Primary Search & Quick Navigation Bar */}
      <section className="relative z-20 mx-auto -mt-6 max-w-6xl px-5 sm:px-6">
        <div className="rounded-2xl border border-border bg-card/95 p-4 sm:p-5 shadow-lg backdrop-blur-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <GlobalSearch vendors={vendors} />
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link href="/vendors" className="w-full sm:w-auto">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto h-12 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20 active:scale-[0.98]"
                >
                  Browse All Stalls ({vendors.length}) <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Subtle Announcement Banner */}
      <div className="mt-8">
        <AnnouncementBanner />
      </div>

      {/* 4. Featured Vendors Section */}
      <section className="mx-auto mt-10 mb-14 max-w-6xl px-5 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              Campus Favorites
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Top Rated Stalls
            </h2>
          </div>
          <Link 
            href="/vendors" 
            className="text-sm font-semibold text-primary hover:text-primary/80 flex items-center gap-1 transition-colors"
          >
            View all {vendors.length} stalls <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {featuredVendors.map((vendor) => (
            <SpotlightCard key={vendor.id} className="h-full">
              <Link 
                href={`/vendors/${vendor.slug || vendor.id}`} 
                className="group flex flex-col h-full p-3.5 sm:p-4"
              >
                <div className="relative mb-3.5 aspect-[4/3] w-full overflow-hidden rounded-xl bg-secondary">
                  <Image 
                    src={vendor.image_url || 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2947&auto=format&fit=crop'} 
                    alt={vendor.name} 
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="rounded-md bg-black/60 backdrop-blur-md px-2 py-0.5 text-xs font-semibold text-amber-300 border border-amber-400/20">
                      {vendor.cuisine_type || 'Food Court'}
                    </span>
                    <span className="flex items-center gap-1 rounded-md bg-black/60 backdrop-blur-md px-2 py-0.5 text-xs font-semibold text-amber-300 border border-white/10">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {vendor.avgRating > 0 ? vendor.avgRating.toFixed(1) : "New"}
                    </span>
                  </div>

                  {/* Bottom Text in Image */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="text-lg font-semibold tracking-tight text-white group-hover:text-amber-200 transition-colors">
                      {vendor.name}
                    </h3>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between pt-1 text-xs text-muted-foreground border-t border-border/50">
                  <span className="flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-primary" /> {vendor.location_in_court || 'SRM Food Court'}
                  </span>
                  <span className="text-xs">
                    {vendor.reviewCount > 0 ? `${vendor.reviewCount} reviews` : 'Be first to review'}
                  </span>
                </div>
              </Link>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* 5. Food Court Campus Features Strip */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl border border-border bg-card/60 p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">Accurate Campus Pricing</h4>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Item prices are verified directly from food stall counter menus—no hidden fees or markup.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">Find Every Stall</h4>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Pinpoint exact stall positions inside the SRM Java Food Court before heading between lectures.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <UtensilsCrossed className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">Hostel Mess Menu</h4>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Check daily hostel dining schedules to decide between mess food and food court stalls.
              </p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

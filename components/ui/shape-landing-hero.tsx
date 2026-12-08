import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { GlobalSearch } from "@/components/global-search";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  is_veg?: unknown;
}

interface HeroVendor {
  id: string;
  slug?: string;
  name: string;
  cuisine_type?: string;
  location_in_court?: string;
  is_open?: boolean;
  image_url?: string;
  menu_items?: MenuItem[];
}

interface HeroProps {
  vendors: HeroVendor[];
  featuredVendor?: HeroVendor;
}

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop";

export function HeroGeometric({ vendors, featuredVendor }: HeroProps) {
  const heroImage = featuredVendor?.image_url || FALLBACK_IMAGE;

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Left: Editorial Headline, Search & Primary Actions */}
          <div className="min-w-0">
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
              Good food. Less searching.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Discover what&apos;s cooking around campus.
            </p>

            {/* Prominent Search */}
            <div className="mt-7 max-w-xl">
              <GlobalSearch vendors={vendors} />
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/vendors"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 active:translate-y-px"
              >
                <span>Explore all {vendors.length} stalls</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/mess"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/25 hover:bg-secondary/50"
              >
                Today&apos;s Mess
              </Link>
            </div>
          </div>

          {/* Right: Photography-led Editorial Feature */}
          {featuredVendor && (
            <Link
              href={`/vendors/${featuredVendor.slug || featuredVendor.id}`}
              className="group block overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/25"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                <Image
                  src={heroImage}
                  alt={featuredVendor.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-border px-4 py-3.5">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {featuredVendor.name}
                  </div>
                  <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                    {featuredVendor.cuisine_type && (
                      <span>{featuredVendor.cuisine_type}</span>
                    )}
                    {featuredVendor.cuisine_type && featuredVendor.location_in_court && (
                      <span aria-hidden="true">·</span>
                    )}
                    {featuredVendor.location_in_court && (
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="h-3 w-3 shrink-0" />
                        {featuredVendor.location_in_court}
                      </span>
                    )}
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary">
                  View menu <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

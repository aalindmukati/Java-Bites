'use client';

import React, { useState } from "react";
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
  cuisines?: string[];
}

export function HeroGeometric({ vendors, featuredVendor, cuisines = [] }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasImage = Boolean(featuredVendor?.image_url) && !imgFailed;

  const tickerItems =
    cuisines.length > 0
      ? cuisines
      : ["South Indian", "North Indian", "Chinese", "Beverages", "Fast Food", "Desserts"];

  return (
    <section className="border-b border-foreground/20 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Left: Cover Typography, Search & Actions */}
          <div className="min-w-0">
            <div className="mb-4 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />
              <span>SRMIST Java Food Court · Campus Guide</span>
            </div>

            <h1 className="font-display text-4xl font-bold uppercase leading-[0.98] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.5rem]">
              Your next meal is{" "}
              <span className="text-primary">closer</span> than you think.
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              Real menus, counter prices, and daily hostel mess schedules across the SRM Java food court—without standing in line to check.
            </p>

            {/* Search */}
            <div className="mt-6 max-w-xl">
              <GlobalSearch vendors={vendors} />
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/vendors"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-foreground px-5 font-mono text-xs font-medium uppercase tracking-wider text-background transition-colors hover:bg-primary hover:text-primary-foreground active:translate-y-px"
              >
                <span>Browse all {vendors.length} stalls</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/mess"
                className="inline-flex h-11 items-center justify-center rounded-sm border border-foreground/30 bg-card px-4 font-mono text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:border-foreground hover:bg-acid hover:text-acid-foreground"
              >
                Today&apos;s Mess
              </Link>
            </div>
          </div>

          {/* Right: Art-Directed Cover Feature */}
          {featuredVendor && (
            <Link
              href={`/vendors/${featuredVendor.slug || featuredVendor.id}`}
              className="group block overflow-hidden rounded-sm border border-foreground/25 bg-card transition-colors hover:border-foreground"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                {hasImage ? (
                  <Image
                    src={featuredVendor.image_url!}
                    alt={featuredVendor.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-foreground p-6 text-background">
                    <span className="font-mono text-xs uppercase tracking-widest text-acid">
                      Featured Stall
                    </span>
                    <span className="font-display text-3xl font-bold uppercase tracking-tight">
                      {featuredVendor.name}
                    </span>
                  </div>
                )}
                <div className="absolute left-3 top-3 rounded-sm bg-acid px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-acid-foreground">
                  Cover Pick
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-foreground/20 px-4 py-3.5">
                <div className="min-w-0">
                  <div className="truncate font-display text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {featuredVendor.name}
                  </div>
                  <div className="mt-0.5 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                    {featuredVendor.cuisine_type && (
                      <span>{featuredVendor.cuisine_type}</span>
                    )}
                    {featuredVendor.cuisine_type && featuredVendor.location_in_court && (
                      <span aria-hidden="true">/</span>
                    )}
                    {featuredVendor.location_in_court && (
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="h-3 w-3 shrink-0" />
                        {featuredVendor.location_in_court}
                      </span>
                    )}
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                  Menu <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </div>

      {/* Subtle Editorial Cuisine Ticker */}
      <div className="overflow-hidden border-t border-foreground/20 bg-card py-2.5" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8">
              <span>{item}</span>
              <span className="text-primary">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

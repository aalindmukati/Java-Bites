'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Star, MapPin, Phone, Clock, Search, ArrowLeft, X, Utensils } from 'lucide-react';
import { ReviewForm } from './review-form';
import { VegIndicator } from '@/components/ui/veg-indicator';
import Image from 'next/image';
import { isVeg, isOpen } from '@/lib/utils';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  is_veg?: unknown;
}

interface Vendor {
  id: string;
  slug?: string;
  name: string;
  description?: string;
  image_url?: string;
  location_in_court?: string;
  phone_number?: string;
  cuisine_type?: string;
  is_open?: boolean;
}

interface Review {
  id: string;
  reviewer_name: string;
  rating?: number;
  review_text: string;
  created_at?: string;
}

interface VendorDetailProps {
  vendor: Vendor;
  menuItems: MenuItem[];
  reviews: Review[];
}

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop';

export function VendorDetailClient({ vendor, menuItems, reviews }: VendorDetailProps) {
  const [budgetFilter, setBudgetFilter] = useState<string>('all');
  const [dietFilter, setDietFilter] = useState<string>('all');
  const [menuSearchQuery, setMenuSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [isCurrentlyOpen, setIsCurrentlyOpen] = useState<boolean | null>(null);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [imgSrc, setImgSrc] = useState(vendor.image_url || FALLBACK_IMAGE);

  useEffect(() => {
    setImgSrc(vendor.image_url || FALLBACK_IMAGE);
  }, [vendor.image_url]);

  useEffect(() => {
    setIsCurrentlyOpen(isOpen(vendor.name, vendor.is_open));
  }, [vendor.name, vendor.is_open]);

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length
      : 0;

  // Filter and group menu items
  const groupedMenu = useMemo(() => {
    let filteredItems = menuItems;

    if (menuSearchQuery.trim()) {
      const q = menuSearchQuery.toLowerCase().trim();
      filteredItems = filteredItems.filter((item) =>
        item.name.toLowerCase().includes(q)
      );
    }

    if (budgetFilter === 'under50') {
      filteredItems = filteredItems.filter((item) => item.price <= 50);
    } else if (budgetFilter === 'under100') {
      filteredItems = filteredItems.filter((item) => item.price <= 100);
    } else if (budgetFilter === 'under150') {
      filteredItems = filteredItems.filter((item) => item.price <= 150);
    } else if (budgetFilter === 'above150') {
      filteredItems = filteredItems.filter((item) => item.price > 150);
    }

    if (dietFilter === 'veg') {
      filteredItems = filteredItems.filter((item) => isVeg(item.is_veg));
    } else if (dietFilter === 'nonveg') {
      filteredItems = filteredItems.filter((item) => !isVeg(item.is_veg));
    }

    return filteredItems.reduce<Record<string, MenuItem[]>>((acc, item) => {
      const cat = item.category || 'Menu';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(item);
      return acc;
    }, {});
  }, [menuItems, budgetFilter, dietFilter, menuSearchQuery]);

  const categories = Object.keys(groupedMenu);

  useEffect(() => {
    if (categories.length > 0 && (!activeCategory || !categories.includes(activeCategory))) {
      setActiveCategory(categories[0]);
    }
  }, [categories, activeCategory]);

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;

      for (const category of categories) {
        const element = categoryRefs.current[category];
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveCategory(category);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [categories]);

  // Tab auto-scroll
  useEffect(() => {
    if (activeCategory) {
      const activeTabElement = tabRefs.current[activeCategory];
      if (activeTabElement) {
        const container = activeTabElement.parentElement;
        if (container) {
          const containerWidth = container.clientWidth;
          const tabWidth = activeTabElement.clientWidth;
          const containerRect = container.getBoundingClientRect();
          const tabRect = activeTabElement.getBoundingClientRect();
          const scrollLeftOffset = tabRect.left - containerRect.left + container.scrollLeft;

          container.scrollTo({
            left: scrollLeftOffset - containerWidth / 2 + tabWidth / 2,
            behavior: 'smooth',
          });
        }
      }
    }
  }, [activeCategory]);

  const scrollToCategory = (category: string) => {
    const element = categoryRefs.current[category];
    if (element) {
      window.scrollTo({ top: element.offsetTop - 130, behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-background pb-24 text-foreground">
      {/* 1. Editorial Vendor Header */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 sm:py-10">
          <Link
            href="/vendors"
            aria-label="Back to all stalls"
            className="mb-6 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All stalls</span>
          </Link>

          <div className="grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
            {/* Identity & Metadata */}
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                {vendor.cuisine_type && (
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 text-foreground">
                    {vendor.cuisine_type}
                  </span>
                )}
                {isCurrentlyOpen !== null && (
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      isCurrentlyOpen
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-red-700 dark:text-red-400'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isCurrentlyOpen
                          ? 'bg-emerald-600 dark:bg-emerald-400'
                          : 'bg-red-600 dark:bg-red-400'
                      }`}
                    />
                    {isCurrentlyOpen ? 'Open now' : 'Closed'}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 tabular-nums text-foreground">
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                  {avgRating > 0 ? avgRating.toFixed(1) : 'New'}
                  <span className="text-muted-foreground">({reviews.length})</span>
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                {vendor.name}
              </h1>

              {vendor.description && (
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {vendor.description}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-border pt-5 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5 text-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  {vendor.location_in_court || 'SRM Java Food Court'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 shrink-0" />
                  9:00 AM – 11:00 PM
                </span>
                {vendor.phone_number && (
                  <a
                    href={`tel:${vendor.phone_number}`}
                    className="flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-primary" />
                    <span className="tabular-nums">{vendor.phone_number}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Clean Vendor Photography */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-secondary">
              <Image
                src={imgSrc}
                alt={vendor.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
                onError={() => {
                  setImgSrc(FALLBACK_IMAGE);
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Menu Controls & Content */}
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        {/* Menu Search & Filters */}
        <div className="mt-8 rounded-xl border border-border bg-card p-4 space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={menuSearchQuery}
              onChange={(e) => setMenuSearchQuery(e.target.value)}
              placeholder={`Search ${vendor.name} menu...`}
              className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-10 text-base text-foreground placeholder:text-muted-foreground outline-none transition-colors hover:border-foreground/25 focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm"
            />
            {menuSearchQuery && (
              <button
                type="button"
                onClick={() => setMenuSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                aria-label="Clear menu search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-3 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-medium text-muted-foreground">Diet</span>
              {[
                { label: 'All', value: 'all' },
                { label: 'Veg', value: 'veg' },
                { label: 'Non-Veg', value: 'nonveg' },
              ].map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setDietFilter(d.value)}
                  className={`min-h-[34px] rounded-md px-2.5 py-1 font-medium transition-colors ${
                    dietFilter === d.value
                      ? 'border border-primary bg-primary/10 text-primary'
                      : 'border border-border bg-background text-muted-foreground hover:border-foreground/25 hover:text-foreground'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-medium text-muted-foreground">Budget</span>
              {[
                { label: 'All', value: 'all' },
                { label: '≤ ₹50', value: 'under50' },
                { label: '≤ ₹100', value: 'under100' },
                { label: '≤ ₹150', value: 'under150' },
              ].map((b) => (
                <button
                  key={b.value}
                  type="button"
                  onClick={() => setBudgetFilter(b.value)}
                  className={`min-h-[34px] rounded-md px-2.5 py-1 font-medium transition-colors ${
                    budgetFilter === b.value
                      ? 'border border-primary bg-primary/10 text-primary'
                      : 'border border-border bg-background text-muted-foreground hover:border-foreground/25 hover:text-foreground'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Category Tabs */}
        {categories.length > 0 && (
          <div className="sticky top-16 z-30 -mx-5 mt-4 flex gap-2 overflow-x-auto border-b border-border bg-background/95 px-5 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 scrollbar-none">
            {categories.map((category) => {
              const count = groupedMenu[category]?.length || 0;
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[category] = el;
                  }}
                  type="button"
                  onClick={() => scrollToCategory(category)}
                  className={`min-h-[36px] shrink-0 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border bg-card text-muted-foreground hover:border-foreground/25 hover:text-foreground'
                  }`}
                >
                  {category}{' '}
                  <span className={isActive ? 'opacity-75' : 'text-muted-foreground'}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Itemized Menu */}
        <div className="mt-8 space-y-10">
          {categories.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-12 text-center">
              <Utensils className="mx-auto mb-3 h-7 w-7 text-muted-foreground" />
              <h2 className="text-base font-semibold text-foreground">
                No menu items match your filter
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Try clearing your search or resetting diet and budget filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setMenuSearchQuery('');
                  setDietFilter('all');
                  setBudgetFilter('all');
                }}
                className="mt-4 text-sm font-medium text-primary hover:underline"
              >
                Reset menu filters
              </button>
            </div>
          ) : (
            categories.map((category) => {
              const items = groupedMenu[category];
              return (
                <div
                  key={category}
                  ref={(el) => {
                    categoryRefs.current[category] = el;
                  }}
                  className="space-y-3"
                >
                  <div className="flex items-baseline justify-between">
                    <h2 className="text-xl font-semibold tracking-[-0.015em] text-foreground">
                      {category}
                    </h2>
                    <span className="text-xs text-muted-foreground">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex min-h-[52px] items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-secondary/40"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <VegIndicator value={item.is_veg} />
                          <span className="truncate text-sm font-medium text-foreground sm:text-base">
                            {item.name}
                          </span>
                        </div>
                        <div className="shrink-0 text-sm font-semibold tabular-nums text-foreground sm:text-base">
                          ₹{item.price}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* 3. Student Reviews */}
        <section className="mt-16 border-t border-border pt-10">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
              Student reviews ({reviews.length})
            </h2>
            {avgRating > 0 && (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums text-foreground">
                <Star className="h-4 w-4 fill-primary text-primary" />
                {avgRating.toFixed(1)} / 5.0
              </span>
            )}
          </div>

          <ReviewForm vendorId={vendor.id} vendorSlug={vendor.slug} />

          <div className="mt-6 space-y-4">
            {reviews.length === 0 ? (
              <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                No reviews yet for {vendor.name}. Be the first student to share your experience.
              </div>
            ) : (
              reviews.map((r) => (
                <div
                  key={r.id}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold uppercase text-foreground">
                        {r.reviewer_name.charAt(0) || 'S'}
                      </div>
                      <span className="text-sm font-semibold text-foreground">
                        {r.reviewer_name}
                      </span>
                    </div>

                    {r.rating && (
                      <div className="flex items-center gap-0.5" aria-label={`Rated ${r.rating} out of 5`}>
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <Star
                            key={starVal}
                            className={`h-3.5 w-3.5 ${
                              starVal <= (r.rating || 5)
                                ? 'fill-primary text-primary'
                                : 'fill-transparent text-border'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="mt-2.5 pl-10 text-sm leading-relaxed text-muted-foreground">
                    {r.review_text}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

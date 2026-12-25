'use client';

import { useState, useMemo, useEffect, useRef, useSyncExternalStore } from 'react';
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

function subscribeClient() {
  return () => {};
}

function getClientMounted() {
  return true;
}

function getServerMounted() {
  return false;
}

export function VendorDetailClient({ vendor, menuItems, reviews }: VendorDetailProps) {
  const [budgetFilter, setBudgetFilter] = useState<string>('all');
  const [dietFilter, setDietFilter] = useState<string>('all');
  const [menuSearchQuery, setMenuSearchQuery] = useState<string>('');
  const [activeCategoryState, setActiveCategoryState] = useState<string>('');
  const [failedImgUrl, setFailedImgUrl] = useState<string | null>(null);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const isClient = useSyncExternalStore(subscribeClient, getClientMounted, getServerMounted);
  const isCurrentlyOpen = isClient ? isOpen(vendor.name, vendor.is_open) : null;
  const hasValidImage = Boolean(vendor.image_url) && failedImgUrl !== vendor.image_url;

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
  const activeCategory = categories.includes(activeCategoryState)
    ? activeCategoryState
    : categories[0] || '';

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;

      for (const category of categories) {
        const element = categoryRefs.current[category];
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveCategoryState(category);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [categories]);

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
      <section className="border-b border-foreground/20 bg-card">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
          <Link
            href="/vendors"
            aria-label="Back to all stalls"
            className="mb-6 inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All stalls</span>
          </Link>

          <div className="grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
            {/* Identity & Metadata */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider">
                {vendor.cuisine_type && (
                  <span className="rounded-sm border border-foreground/20 bg-background px-2 py-0.5 text-foreground">
                    {vendor.cuisine_type}
                  </span>
                )}
                {isCurrentlyOpen !== null && (
                  <span
                    className={`rounded-sm px-2 py-0.5 font-semibold ${
                      isCurrentlyOpen
                        ? 'bg-acid text-acid-foreground'
                        : 'border border-border bg-secondary text-muted-foreground'
                    }`}
                  >
                    {isCurrentlyOpen ? 'Open Now' : 'Closed'}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-sm border border-foreground/20 bg-background px-2 py-0.5 font-semibold tabular-nums text-foreground">
                  <Star className="h-3 w-3 fill-primary text-primary" />
                  {avgRating > 0 ? avgRating.toFixed(1) : 'NEW'}
                  <span className="text-muted-foreground">({reviews.length})</span>
                </span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
                {vendor.name}
              </h1>

              {vendor.description && (
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {vendor.description}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-foreground/15 pt-5 font-mono text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5 text-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                  {vendor.location_in_court || 'SRM Java Food Court'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  9:00 AM – 11:00 PM
                </span>
                {vendor.phone_number && (
                  <a
                    href={`tel:${vendor.phone_number}`}
                    className="flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-primary" />
                    <span className="tabular-nums">{vendor.phone_number}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Vendor Photography or Honest Typographic Fallback */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-foreground/25 bg-secondary">
              {hasValidImage ? (
                <Image
                  src={vendor.image_url!}
                  alt={vendor.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover"
                  onError={() => {
                    setFailedImgUrl(vendor.image_url || null);
                  }}
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-foreground p-6 text-background">
                  <span className="font-mono text-xs uppercase tracking-widest text-acid">
                    {vendor.cuisine_type || 'Food Stall'}
                  </span>
                  <span className="font-display text-3xl font-bold uppercase leading-tight">
                    {vendor.name}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Menu Controls & Printed Menu */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Menu Search & Filters */}
        <div className="mt-8 rounded-sm border border-foreground/20 bg-card p-4 space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={menuSearchQuery}
              onChange={(e) => setMenuSearchQuery(e.target.value)}
              placeholder={`Search ${vendor.name} menu...`}
              className="h-11 w-full rounded-sm border border-foreground/30 bg-background pl-10 pr-10 text-base text-foreground placeholder:text-muted-foreground outline-none transition-colors hover:border-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 sm:text-sm"
            />
            {menuSearchQuery && (
              <button
                type="button"
                onClick={() => setMenuSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                aria-label="Clear menu search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-3 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 uppercase text-muted-foreground">Diet</span>
              {[
                { label: 'All', value: 'all' },
                { label: 'Veg', value: 'veg' },
                { label: 'Non-Veg', value: 'nonveg' },
              ].map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setDietFilter(d.value)}
                  className={`min-h-[34px] rounded-sm px-2.5 py-1 transition-colors ${
                    dietFilter === d.value
                      ? 'bg-primary font-semibold text-primary-foreground'
                      : 'border border-foreground/20 bg-background text-muted-foreground hover:border-foreground hover:text-foreground'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 uppercase text-muted-foreground">Budget</span>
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
                  className={`min-h-[34px] rounded-sm px-2.5 py-1 transition-colors ${
                    budgetFilter === b.value
                      ? 'bg-primary font-semibold text-primary-foreground'
                      : 'border border-foreground/20 bg-background text-muted-foreground hover:border-foreground hover:text-foreground'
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
          <div className="sticky top-16 z-30 -mx-4 mt-4 flex gap-2 overflow-x-auto border-b border-foreground/20 bg-background/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 scrollbar-none">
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
                  className={`min-h-[36px] shrink-0 rounded-sm border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'border-foreground bg-foreground font-semibold text-background'
                      : 'border-foreground/20 bg-card text-muted-foreground hover:border-foreground hover:text-foreground'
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

        {/* Printed Menu List */}
        <div className="mt-8 space-y-10">
          {categories.length === 0 ? (
            <div className="rounded-sm border border-foreground/20 bg-card p-12 text-center">
              <Utensils className="mx-auto mb-3 h-7 w-7 text-muted-foreground" />
              <h2 className="font-display text-lg font-bold uppercase text-foreground">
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
                className="mt-4 font-mono text-xs font-medium uppercase tracking-wider text-primary hover:underline"
              >
                Reset menu filters
              </button>
            </div>
          ) : (
            categories.map((category, catIdx) => {
              const items = groupedMenu[category];
              return (
                <div
                  key={category}
                  ref={(el) => {
                    categoryRefs.current[category] = el;
                  }}
                  className="space-y-3"
                >
                  <div className="flex items-baseline justify-between border-b border-foreground/20 pb-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-primary">
                        {String(catIdx + 1).padStart(2, '0')}
                      </span>
                      <h2 className="font-display text-xl font-bold uppercase tracking-[-0.015em] text-foreground">
                        {category}
                      </h2>
                    </div>
                    <span className="font-mono text-xs uppercase text-muted-foreground">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="divide-y divide-border overflow-hidden rounded-sm border border-foreground/20 bg-card">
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
                        <div className="shrink-0 font-mono text-sm font-semibold tabular-nums text-foreground sm:text-base">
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
        <section className="mt-16 border-t border-foreground/20 pt-10">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-foreground">
              Student reviews ({reviews.length})
            </h2>
            {avgRating > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-foreground/20 bg-card px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-foreground">
                <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                {avgRating.toFixed(1)} / 5.0
              </span>
            )}
          </div>

          <ReviewForm vendorId={vendor.id} vendorSlug={vendor.slug} />

          <div className="mt-6 space-y-3">
            {reviews.length === 0 ? (
              <div className="rounded-sm border border-foreground/20 bg-card p-8 text-center text-sm text-muted-foreground">
                No reviews yet for {vendor.name}. Be the first student to share your experience.
              </div>
            ) : (
              reviews.map((r) => (
                <div
                  key={r.id}
                  className="rounded-sm border border-foreground/20 bg-card p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-sm bg-foreground font-mono text-xs font-bold uppercase text-background">
                        {r.reviewer_name.charAt(0) || 'S'}
                      </div>
                      <span className="font-display text-sm font-bold text-foreground">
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
                  <p className="mt-2.5 pl-9 text-sm leading-relaxed text-muted-foreground">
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

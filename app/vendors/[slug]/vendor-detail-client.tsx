'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Star, MapPin, Phone, Clock, Search, ArrowLeft, X, Utensils } from 'lucide-react';
import { ReviewForm } from './review-form';
import { VegIndicator } from '@/components/ui/veg-indicator';
import Image from 'next/image';
import { isVeg } from '@/lib/utils';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  is_veg?: any;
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

export function VendorDetailClient({ vendor, menuItems, reviews }: VendorDetailProps) {
  const [budgetFilter, setBudgetFilter] = useState<string>('all');
  const [dietFilter, setDietFilter] = useState<string>('all');
  const [menuSearchQuery, setMenuSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('');
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const fallbackImage =
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop';
  const [imgSrc, setImgSrc] = useState(vendor.image_url || fallbackImage);

  useEffect(() => {
    setImgSrc(vendor.image_url || fallbackImage);
  }, [vendor.image_url]);

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length
      : 0;

  // Filter and group menu items
  const groupedMenu = useMemo(() => {
    let filteredItems = menuItems;

    // Search query filter
    if (menuSearchQuery.trim()) {
      const q = menuSearchQuery.toLowerCase().trim();
      filteredItems = filteredItems.filter((item) =>
        item.name.toLowerCase().includes(q)
      );
    }

    // Budget filter
    if (budgetFilter === 'under50') {
      filteredItems = filteredItems.filter((item) => item.price <= 50);
    } else if (budgetFilter === 'under100') {
      filteredItems = filteredItems.filter((item) => item.price <= 100);
    } else if (budgetFilter === 'under150') {
      filteredItems = filteredItems.filter((item) => item.price <= 150);
    } else if (budgetFilter === 'above150') {
      filteredItems = filteredItems.filter((item) => item.price > 150);
    }

    // Diet filter
    if (dietFilter === 'veg') {
      filteredItems = filteredItems.filter((item) => isVeg(item.is_veg));
    } else if (dietFilter === 'nonveg') {
      filteredItems = filteredItems.filter((item) => !isVeg(item.is_veg));
    }

    // Group by category
    const grouped = filteredItems.reduce<Record<string, MenuItem[]>>((acc, item) => {
      const cat = item.category || 'General';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(item);
      return acc;
    }, {});

    return grouped;
  }, [menuItems, budgetFilter, dietFilter, menuSearchQuery]);

  const categories = Object.keys(groupedMenu);

  useEffect(() => {
    if (categories.length > 0 && (!activeCategory || !categories.includes(activeCategory))) {
      setActiveCategory(categories[0]);
    }
  }, [categories, activeCategory]);

  // Scroll tracking to update active category tab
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

  // Tab auto-scroll into view when active tab changes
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
    <main className="relative min-h-screen bg-background pb-24 text-foreground">
      
      {/* 1. Header Banner & Cover Image */}
      <div className="relative z-0 h-60 w-full sm:h-72 md:h-80 bg-secondary">
        <Image
          src={imgSrc}
          alt={vendor.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          onError={() => {
            setImgSrc(fallbackImage);
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/30" />
      </div>

      {/* 2. Vendor Profile Info Container */}
      <div className="relative z-10 mx-auto -mt-20 max-w-5xl px-5 sm:px-6">
        
        {/* Back Link */}
        <Link
          href="/vendors"
          aria-label="Back to food stalls directory"
          className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/90 px-3.5 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur-md transition-colors hover:border-primary/50 hover:text-foreground shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Food Stalls
        </Link>

        {/* Vendor Header Card */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {vendor.cuisine_type && (
                  <span className="rounded-md bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {vendor.cuisine_type}
                  </span>
                )}
                <span className="flex items-center gap-1 rounded-md bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {avgRating > 0 ? avgRating.toFixed(1) : 'New'} ({reviews.length} reviews)
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
                {vendor.name}
              </h1>
            </div>

            {/* Quick Contact or Stall Badge */}
            {vendor.phone_number && (
              <a
                href={`tel:${vendor.phone_number}`}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary/50 transition-colors shrink-0 self-start"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>Call Stall: {vendor.phone_number}</span>
              </a>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-muted-foreground border-t border-border pt-4">
            <span className="flex items-center gap-1.5 font-medium text-foreground">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              {vendor.location_in_court || 'SRM Java Food Court'}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-primary shrink-0" />
              9:00 AM – 11:00 PM (Daily)
            </span>
            <span className="flex items-center gap-1.5 text-emerald-500 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Open Now
            </span>
          </div>
        </div>

        {/* 3. In-Menu Search & Filters Bar */}
        <div className="mt-6 rounded-2xl border border-border bg-card p-4 shadow-xs space-y-3">
          {/* Menu Search */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="search"
              value={menuSearchQuery}
              onChange={(e) => setMenuSearchQuery(e.target.value)}
              placeholder="Search items in this menu (e.g. Fried Rice, Paneer, Shake)..."
              className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors hover:border-primary/40 focus:border-primary focus:ring-1 focus:ring-primary/20"
            />
            {menuSearchQuery && (
              <button
                type="button"
                onClick={() => setMenuSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                aria-label="Clear menu search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Dietary and Budget Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/50 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground font-medium mr-1">Diet:</span>
              {[
                { label: 'All Items', value: 'all' },
                { label: 'Veg Only', value: 'veg' },
                { label: 'Non-Veg', value: 'nonveg' },
              ].map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setDietFilter(d.value)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    dietFilter === d.value
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'border border-border bg-secondary/40 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground font-medium mr-1">Budget:</span>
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
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    budgetFilter === b.value
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'border border-border bg-secondary/40 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Sticky Category Quick-Jump Tabs */}
        {categories.length > 0 && (
          <div className="sticky top-16 z-30 -mx-5 flex gap-2 overflow-x-auto border-b border-border bg-background/95 px-5 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 scrollbar-none mt-4">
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
                  className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? 'border-primary bg-primary text-primary-foreground shadow-xs'
                      : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  }`}
                >
                  {category}{' '}
                  <span className={`ml-1 text-xs ${isActive ? 'text-primary-foreground/80' : 'text-muted-foreground/70'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* 5. Itemized Menu Section */}
        <div className="mt-8 space-y-8">
          {categories.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
              <Utensils className="mx-auto h-8 w-8 text-muted-foreground mb-3" />
              <h3 className="text-base font-semibold text-foreground">No menu items match your filter</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Try clearing your search query or switching diet filters back to All.
              </p>
              <button
                type="button"
                onClick={() => {
                  setMenuSearchQuery('');
                  setDietFilter('all');
                  setBudgetFilter('all');
                }}
                className="mt-4 text-xs font-semibold text-primary hover:underline"
              >
                Reset Menu Filters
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
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">
                      {category}
                    </h2>
                    <span className="text-xs text-muted-foreground font-medium">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-border bg-card divide-y divide-border/60 shadow-xs">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex min-h-13 items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-secondary/30"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <VegIndicator value={item.is_veg} />
                          <span className="text-sm font-medium text-foreground truncate">
                            {item.name}
                          </span>
                        </div>
                        <div className="shrink-0 text-sm font-semibold tabular-nums text-foreground">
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

        {/* 6. Student Reviews Section */}
        <section className="mt-16 border-t border-border pt-10">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                Feedback & Ratings
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mt-0.5">
                Student Reviews ({reviews.length})
              </h2>
            </div>
            {avgRating > 0 && (
              <div className="flex items-center gap-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 text-sm font-semibold text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <span>{avgRating.toFixed(1)} / 5.0</span>
              </div>
            )}
          </div>

          {/* Review Submission Form */}
          <ReviewForm vendorId={vendor.id} vendorSlug={vendor.slug} />

          {/* List of Previous Reviews */}
          <div className="mt-6 space-y-4">
            {reviews.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card/40 p-8 text-center text-sm text-muted-foreground">
                No reviews yet for this stall. Be the first SRM student to share your thoughts!
              </div>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs uppercase">
                        {r.reviewer_name.charAt(0) || 'S'}
                      </div>
                      <span className="font-semibold text-sm text-foreground">
                        {r.reviewer_name}
                      </span>
                    </div>

                    {r.rating && (
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <Star
                            key={starVal}
                            className={`w-3.5 h-3.5 ${
                              starVal <= (r.rating || 5)
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-border fill-transparent'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pl-10">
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

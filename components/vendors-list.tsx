'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { VendorCard } from './vendor-card';
import { Search, ChevronDown, UtensilsCrossed, X, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { isVeg } from '@/lib/utils';

interface MenuItem {
  name: string;
  price: number;
  category: string;
  is_veg?: unknown;
}

interface Vendor {
  id: string;
  slug?: string;
  name: string;
  description: string;
  cuisine_type: string;
  location_in_court: string;
  is_open: boolean;
  image_url: string;
  menu_items?: MenuItem[];
  avgRating?: number;
  reviewCount?: number;
}

interface VendorsListProps {
  vendors: Vendor[];
  uniqueCuisines: string[];
}

export function VendorsList({ vendors, uniqueCuisines }: VendorsListProps) {
  const searchParams = useSearchParams();
  const initialSearch = searchParams?.get('search') || '';
  const initialCuisine = searchParams?.get('cuisine') || '';
  const initialBudget = searchParams?.get('budget') || 'all';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedQuery, setDebouncedQuery] = useState(initialSearch);
  const [cuisineFilter, setCuisineFilter] = useState(initialCuisine);
  const [budgetFilter, setBudgetFilter] = useState<string>(initialBudget);
  const [vegFilter, setVegFilter] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 200);

    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setVisibleCount(12);
  };

  const hasActiveFilters = Boolean(
    debouncedQuery || cuisineFilter || budgetFilter !== 'all' || vegFilter !== 'all'
  );

  const resetAllFilters = () => {
    setSearchQuery('');
    setDebouncedQuery('');
    setCuisineFilter('');
    setBudgetFilter('all');
    setVegFilter('all');
    setVisibleCount(12);
  };

  const filteredVendors = useMemo(() => {
    const lower = debouncedQuery.toLowerCase().trim();
    return vendors.filter((vendor) => {
      const nameMatch = vendor.name.toLowerCase().includes(lower);
      const cuisineNameMatch = vendor.cuisine_type?.toLowerCase().includes(lower);
      const locationMatch = vendor.location_in_court?.toLowerCase().includes(lower);
      const itemMatch = vendor.menu_items?.some(
        (item) =>
          item.name.toLowerCase().includes(lower) ||
          item.category.toLowerCase().includes(lower)
      );

      const searchMatch = !lower || nameMatch || cuisineNameMatch || locationMatch || itemMatch;
      const cuisineMatch = cuisineFilter ? vendor.cuisine_type === cuisineFilter : true;

      const budgetMatch = (() => {
        if (budgetFilter === 'all') return true;
        if (budgetFilter === 'under50') return vendor.menu_items?.some((item) => item.price <= 50);
        if (budgetFilter === 'under100') return vendor.menu_items?.some((item) => item.price <= 100);
        if (budgetFilter === 'under150') return vendor.menu_items?.some((item) => item.price <= 150);
        if (budgetFilter === 'above150') return vendor.menu_items?.some((item) => item.price > 150);
        return true;
      })();

      const vegMatch = (() => {
        if (vegFilter === 'all') return true;
        if (vegFilter === 'veg') return vendor.menu_items?.some((item) => isVeg(item.is_veg));
        if (vegFilter === 'nonveg') return vendor.menu_items?.some((item) => !isVeg(item.is_veg));
        return true;
      })();

      return searchMatch && cuisineMatch && budgetMatch && vegMatch;
    });
  }, [vendors, debouncedQuery, cuisineFilter, budgetFilter, vegFilter]);

  const visibleVendors = useMemo(() => {
    return filteredVendors.slice(0, visibleCount);
  }, [filteredVendors, visibleCount]);

  return (
    <div className="bg-background text-foreground">
      {/* Search & Filter Controls */}
      <section className="border-y border-foreground/20 bg-card px-4 py-5 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-4">
          {/* Search + Today's Mess */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-2xl">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search stalls, dishes, or categories..."
                className="h-11 w-full rounded-sm border border-foreground/30 bg-background pl-10 pr-10 text-base text-foreground placeholder:text-muted-foreground outline-none transition-colors hover:border-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <Link
              href="/mess"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-sm border border-foreground/30 bg-background px-4 font-mono text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:border-foreground hover:bg-acid hover:text-acid-foreground"
            >
              <UtensilsCrossed className="h-4 w-4 text-primary" />
              <span>Today&apos;s Mess</span>
            </Link>
          </div>

          {/* Cuisines */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              type="button"
              onClick={() => setCuisineFilter('')}
              className={`min-h-[36px] shrink-0 rounded-sm px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                !cuisineFilter
                  ? 'bg-foreground font-semibold text-background'
                  : 'border border-foreground/20 bg-background text-muted-foreground hover:border-foreground hover:text-foreground'
              }`}
            >
              All
            </button>
            {uniqueCuisines.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCuisineFilter(cuisineFilter === c ? '' : c)}
                className={`min-h-[36px] shrink-0 rounded-sm px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  cuisineFilter === c
                    ? 'bg-foreground font-semibold text-background'
                    : 'border border-foreground/20 bg-background text-muted-foreground hover:border-foreground hover:text-foreground'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Budget & Diet */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {/* Budget */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Budget
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: 'All', value: 'all' },
                    { label: '≤ ₹50', value: 'under50' },
                    { label: '≤ ₹100', value: 'under100' },
                    { label: '≤ ₹150', value: 'under150' },
                    { label: '> ₹150', value: 'above150' },
                  ].map((item) => {
                    const isActive = budgetFilter === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setBudgetFilter(item.value)}
                        className={`min-h-[34px] rounded-sm px-2.5 py-1 font-mono text-xs transition-colors ${
                          isActive
                            ? 'bg-primary font-semibold text-primary-foreground'
                            : 'border border-foreground/20 bg-background text-muted-foreground hover:border-foreground hover:text-foreground'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Diet */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Diet
                </span>
                <div className="flex items-center gap-1.5">
                  {[
                    { label: 'All', value: 'all' },
                    { label: 'Veg', value: 'veg' },
                    { label: 'Non-Veg', value: 'nonveg' },
                  ].map((item) => {
                    const isActive = vegFilter === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setVegFilter(item.value)}
                        className={`min-h-[34px] rounded-sm px-2.5 py-1 font-mono text-xs transition-colors ${
                          isActive
                            ? 'bg-primary font-semibold text-primary-foreground'
                            : 'border border-foreground/20 bg-background text-muted-foreground hover:border-foreground hover:text-foreground'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex min-h-[34px] items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-primary hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="px-4 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredVendors.length}</span>{' '}
              {filteredVendors.length === 1 ? 'stall' : 'stalls'}
            </p>
          </div>

          {visibleVendors.length === 0 ? (
            <div className="mx-auto my-8 max-w-md rounded-sm border border-foreground/25 bg-card px-6 py-12 text-center">
              <h2 className="font-display text-lg font-bold uppercase text-foreground">
                No stalls match those filters
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Try clearing a filter or searching for another dish.
              </p>
              <div className="mt-5">
                <Button
                  onClick={resetAllFilters}
                  variant="outline"
                  className="h-10 rounded-sm border-foreground/30 px-4 font-mono text-xs uppercase tracking-wider"
                >
                  <RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Clear all filters
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleVendors.map((vendor) => (
                  <VendorCard
                    key={vendor.id}
                    vendor={vendor}
                    avgRating={vendor.avgRating || 0}
                  />
                ))}
              </div>

              {visibleCount < filteredVendors.length && (
                <div className="mt-12 flex justify-center">
                  <Button
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    variant="outline"
                    className="h-11 rounded-sm border-foreground/30 bg-card px-6 font-mono text-xs font-medium uppercase tracking-wider text-foreground hover:border-foreground hover:bg-secondary"
                  >
                    Show more ({filteredVendors.length - visibleCount} left)
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

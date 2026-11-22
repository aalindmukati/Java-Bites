'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { VendorCard } from './vendor-card';
import { Search, ChevronDown, UtensilsCrossed, X, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { isVeg } from '@/lib/utils';

interface MenuItem {
  name: string;
  price: number;
  category: string;
  is_veg?: any;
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
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedQuery, setDebouncedQuery] = useState(initialSearch);
  const [cuisineFilter, setCuisineFilter] = useState('');
  const [budgetFilter, setBudgetFilter] = useState<string>('all');
  const [vegFilter, setVegFilter] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 250);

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
      // 1. Text Search matching vendor name, cuisine, location, or menu dishes
      const nameMatch = vendor.name.toLowerCase().includes(lower);
      const cuisineNameMatch = vendor.cuisine_type?.toLowerCase().includes(lower);
      const locationMatch = vendor.location_in_court?.toLowerCase().includes(lower);
      const itemMatch = vendor.menu_items?.some(
        (item) =>
          item.name.toLowerCase().includes(lower) ||
          item.category.toLowerCase().includes(lower)
      );

      const searchMatch = !lower || nameMatch || cuisineNameMatch || locationMatch || itemMatch;

      // 2. Cuisine filter
      const cuisineMatch = cuisineFilter ? vendor.cuisine_type === cuisineFilter : true;

      // 3. Budget filter (checks vendor menu pricing)
      const budgetMatch = (() => {
        if (budgetFilter === 'all') return true;
        if (budgetFilter === 'under50') return vendor.menu_items?.some((item) => item.price <= 50);
        if (budgetFilter === 'under100') return vendor.menu_items?.some((item) => item.price <= 100);
        if (budgetFilter === 'under150') return vendor.menu_items?.some((item) => item.price <= 150);
        if (budgetFilter === 'above150') return vendor.menu_items?.some((item) => item.price > 150);
        return true;
      })();

      // 4. Veg/Non-Veg filter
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
      {/* Search & Filter Header Section */}
      <section className="border-b border-border bg-card/40 px-5 pb-8 pt-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-6">
          
          {/* Main Search Bar & Quick Mess Shortcut */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search food stalls, dishes, or categories (e.g. Parotta, Juice)..."
                className="h-12 w-full rounded-xl border border-border bg-card pl-12 pr-10 text-base text-foreground placeholder:text-muted-foreground outline-none transition-[background-color,border-color] duration-150 hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <Link
              href="/mess"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary/15 shrink-0"
            >
              <UtensilsCrossed className="h-4 w-4" />
              <span>Today&apos;s Mess</span>
            </Link>
          </div>

          {/* Filter Controls Row */}
          <div className="space-y-4">
            {/* 1. Cuisine Pills */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider shrink-0 mr-1 hidden sm:inline">
                Cuisine:
              </span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none w-full">
                <button
                  type="button"
                  onClick={() => setCuisineFilter('')}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    !cuisineFilter
                      ? 'bg-primary text-primary-foreground shadow-xs'
                      : 'border border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  }`}
                >
                  All Cuisines
                </button>
                {uniqueCuisines.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCuisineFilter(cuisineFilter === c ? '' : c)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      cuisineFilter === c
                        ? 'bg-primary text-primary-foreground shadow-xs'
                        : 'border border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Budget and Diet Filters */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border/50">
              <div className="flex flex-wrap items-center gap-6">
                
                {/* Budget */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">Budget:</span>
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
                          className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                            isActive
                              ? 'bg-primary/15 text-primary border border-primary/40 font-semibold'
                              : 'border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Diet */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">Diet:</span>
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
                          className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                            isActive
                              ? 'bg-primary/15 text-primary border border-primary/40 font-semibold'
                              : 'border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Reset button if filters active */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors ml-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset all filters
                </button>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* Vendor Cards Grid Section */}
      <section className="px-5 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-6xl">
          
          {/* Results Summary Bar */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredVendors.length}</span>{' '}
              {filteredVendors.length === 1 ? 'stall' : 'stalls'}{' '}
              {hasActiveFilters ? 'matching filters' : 'at SRM Java Food Court'}
            </p>
          </div>

          {visibleVendors.length === 0 ? (
            /* Empty State */
            <div className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center max-w-md mx-auto my-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-muted-foreground mb-4">
                <SlidersHorizontal className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-foreground">No food stalls match your criteria</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Try loosening your budget, clearing the cuisine filter, or searching for a different dish name.
              </p>
              <div className="mt-5">
                <Button 
                  onClick={resetAllFilters}
                  variant="outline"
                  className="h-10 rounded-xl border-border hover:bg-secondary text-xs font-semibold"
                >
                  <RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Clear All Filters
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Vendor Cards Grid */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleVendors.map((vendor) => (
                  <VendorCard
                    key={vendor.id}
                    vendor={vendor}
                    avgRating={vendor.avgRating || 0}
                  />
                ))}
              </div>

              {/* Load More Pagination */}
              {visibleCount < filteredVendors.length && (
                <div className="mt-12 flex justify-center">
                  <Button
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    variant="outline"
                    className="h-11 rounded-xl border-border bg-card px-6 text-sm font-medium text-foreground hover:bg-secondary"
                  >
                    Load More Stalls ({filteredVendors.length - visibleCount} remaining){' '}
                    <ChevronDown className="ml-2 w-4 h-4" />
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
